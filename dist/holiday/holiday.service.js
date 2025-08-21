"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HolidayService = void 0;
const holiday_entity_1 = require("../entity/holiday.entity");
const member_entity_1 = require("../entity/member.entity");
const dayMember_entity_1 = require("../entity/dayMember.entity");
class HolidayService {
    constructor(holidayRepository, memberRepository, dataSource) {
        this.holidayRepository = holidayRepository;
        this.memberRepository = memberRepository;
        this.dataSource = dataSource;
    }
    deleteHoliday(yearMonth) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.dataSource.transaction((manager) => __awaiter(this, void 0, void 0, function* () {
                yield manager
                    .createQueryBuilder()
                    .delete()
                    .from(holiday_entity_1.Holiday)
                    .where("date LIKE :yearMonth", { yearMonth: `${yearMonth}-%` })
                    .execute();
            }));
        });
    }
    getHoliday(year, month) {
        return __awaiter(this, void 0, void 0, function* () {
            const daysInMonth = new Date(Number(year), Number(month), 0).getDate();
            // padstart를 사용해서 글자가 2글자보다 작으면 앞에 0을 넣어 2글자를 채움 EX) 07
            const start = `${year}-${month.padStart(2, '0')}-01`;
            const end = `${year}-${month.padStart(2, '0')}-${daysInMonth}`;
            const holidays = yield this.holidayRepository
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
        });
    }
    getMonth() {
        return __awaiter(this, void 0, void 0, function* () {
            const months = yield this.holidayRepository
                .createQueryBuilder("holiday")
                // 2025-07-09라면 2025-07만 추출한다
                .select("DISTINCT SUBSTRING(holiday.date, 1, 7)", "month")
                .orderBy("month", "ASC")
                .getRawMany();
            return months.map((m) => m.month);
        });
    }
    registerHolidaysInTransaction(holidaysData) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.dataSource.transaction((manager) => __awaiter(this, void 0, void 0, function* () {
                for (const { date, holidayType, members } of holidaysData) {
                    // manager로 각각의 저장 처리
                    let holiday = yield manager.findOne(holiday_entity_1.Holiday, {
                        where: { date },
                        relations: ["dayMembers", "dayMembers.member"],
                    });
                    if (!holiday) {
                        holiday = manager.create(holiday_entity_1.Holiday, { date, holidayType, dayMembers: [] });
                        yield manager.save(holiday_entity_1.Holiday, holiday);
                    }
                    else {
                        holiday.holidayType = holidayType;
                        yield manager.save(holiday_entity_1.Holiday, holiday);
                    }
                    // 기존 DayMember 전부 삭제 후 재등록 (덮어쓰기)
                    yield manager.delete(dayMember_entity_1.DayMember, { holiday: { id: holiday.id } });
                    if (members && members.length > 0) {
                        const memberEntities = yield manager.find(member_entity_1.Member, {
                            where: members.map((m) => ({ name: m.name })),
                        });
                        if (memberEntities.length !== members.length) {
                            throw new Error("하나 이상의 멤버를 찾을 수 없습니다.");
                        }
                        const dayMembers = members.map(m => {
                            const memberEntity = memberEntities.find(me => me.name === m.name);
                            return manager.create(dayMember_entity_1.DayMember, {
                                holiday,
                                member: memberEntity,
                                memberType: m.type // 요청에서 받은 DayMember.type 저장
                            });
                        });
                        yield manager.save(dayMember_entity_1.DayMember, dayMembers);
                    }
                }
            }));
        });
    }
}
exports.HolidayService = HolidayService;
