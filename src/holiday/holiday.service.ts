import { DataSource, In, Repository } from "typeorm";
import { Holiday } from "../entity/holiday.entity";
import { Member } from "../entity/member.entity";
import { DayMember } from "../entity/dayMember.entity";

export class HolidayService {
    constructor(
        private readonly holidayRepository: Repository<Holiday>,
        private readonly memberRepository: Repository<Member>,
        private readonly dataSource: DataSource
    ) { }

    async deleteHoliday(yearMonth: string): Promise<void> {
        await this.dataSource.transaction(async (manager) => {

            await manager
                .createQueryBuilder()
                .delete()
                .from(Holiday)
                .where("date LIKE :yearMonth", { yearMonth: `${yearMonth}-%` })
                .execute();
        });
    }

    async getHoliday(year: string, month: string): Promise<{ id: number; date: string; holidayType: string; members: { id: number; name: string; type: string; }[] }[]> {

        const daysInMonth = new Date(Number(year), Number(month), 0).getDate();

        // padstart를 사용해서 글자가 2글자보다 작으면 앞에 0을 넣어 2글자를 채움 EX) 07
        const start = `${year}-${month.padStart(2, '0')}-01`;
        const end = `${year}-${month.padStart(2, '0')}-${daysInMonth}`;

        const holidays = await this.holidayRepository
            .createQueryBuilder("holiday")
            .leftJoinAndSelect("holiday.dayMembers", "dayMember")
            .leftJoinAndSelect("dayMember.member", "member")
            .where("holiday.date BETWEEN :start AND :end", {
                start,
                end
            })
            .getMany();

        return holidays.map((holiday) => ({
            id: holiday.id,
            date: holiday.date,
            holidayType: holiday.holidayType,
            members: holiday.dayMembers.map((dm) => ({
                id: dm.member.id,
                name: dm.member.name,
                type: dm.memberType
            }))
        }));
    }

    async getMonth(): Promise<string[]> {
        const months = await this.holidayRepository
            .createQueryBuilder("holiday")
            // 2025-07-09라면 2025-07만 추출한다
            .select("DISTINCT SUBSTRING(holiday.date, 1, 7)", "month")
            .orderBy("month", "ASC")
            .getRawMany();

        return months.map((m) => m.month);
    }

    async registerHolidaysInTransaction(
        holidaysData: Array<{
            date: string;
            holidayType: "legal" | "nonLegal";
            members?: { name: string; type: "annual" | "nonAunnual" }[];
        }>
    ): Promise<void> {
        await this.dataSource.transaction(async (manager) => {
            for (const { date, holidayType, members } of holidaysData) {
                // manager로 각각의 저장 처리
                let holiday = await manager.findOne(Holiday, {
                    where: { date },
                    relations: ["dayMembers", "dayMembers.member"],
                });

                if (!holiday) {
                    holiday = manager.create(Holiday, { date, holidayType, dayMembers: [] });
                    await manager.save(Holiday, holiday);
                } else {
                    holiday.holidayType = holidayType;
                    await manager.save(Holiday, holiday);
                }

                // 기존 DayMember 전부 삭제 후 재등록 (덮어쓰기)
                await manager.delete(DayMember, { holiday: { id: holiday.id } });

                if (members && members.length > 0) {
                    const memberEntities = await manager.find(Member, {
                        where: members.map((m) => ({ name: m.name })),
                    });

                    if (memberEntities.length !== members.length) {
                        throw new Error("하나 이상의 멤버를 찾을 수 없습니다.");
                    }

                    const dayMembers = members.map(m => {
                        const memberEntity = memberEntities.find(me => me.name === m.name);
                        return manager.create(DayMember, {
                            holiday,
                            member: memberEntity,
                            memberType: m.type // 요청에서 받은 DayMember.type 저장
                        });
                    });
                    await manager.save(DayMember, dayMembers);
                }
            }
        });
    }

}