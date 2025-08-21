import { DataSource, Repository } from "typeorm";
import { Member } from "../entity/member.entity";
import createHttpError from "http-errors";
import { Holiday } from "../entity/holiday.entity";
export class MemberService {
    constructor(
        private readonly memberRepository: Repository<Member>,
        private readonly dataSource: DataSource
    ) {
    }

    async registerMember(name: string, role: string, monthHoliday: number): Promise<Member> {

        const member = await this.memberRepository.findOne({
            where: { name: name }
        })

        if (member) {
            throw createHttpError(404, "이미 존재하는 이름입니다.");
        }

        const registerMember = await this.memberRepository.save({
            name: name,
            role: role,
            monthHoliday: monthHoliday
        });

        return registerMember;
    }

    async deleteMember(id: number): Promise<{ message: string }> {

        const findMember = await this.memberRepository.findOne({
            where: { id },
            relations: ['dayMembers']
        });

        if (!findMember) {
            throw createHttpError(404, "존재하지 않는 멤버입니다.")
        }
        // await this.dataSource.transaction(async (manager) => {
        //     for (const holiday of findMember.dayMembers) {
        //         await manager.createQueryBuilder()
        //             .relation(Holiday, "members")
        //             .of(holiday) // Holiday 기준
        //             .remove(findMember); // 연결 끊을 대상
        //     }

        //     await manager.getRepository(Member).delete({ id });
        // });

        await this.memberRepository.delete(id);

        return { message: "멤버가 삭제되었습니다." }
    }

    async updateMember(id: number, updateName: string, updateRole: string, updateHoliday: number): Promise<Member | null> {
        await this.memberRepository.update(
            { id: id },
            { name: updateName, role: updateRole, monthHoliday: updateHoliday }
        )

        return this.memberRepository.findOneBy({ id: id });
    }

    async findAllMember(): Promise<Member[]> {

        const findAllMember = await this.memberRepository.find();

        return findAllMember;
    }

    async findOneMember(id: number): Promise<Member | null> {
        const findOneMember = await this.memberRepository.findOneBy({
            id: id
        });

        return findOneMember;
    }


}