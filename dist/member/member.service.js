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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberService = void 0;
const http_errors_1 = __importDefault(require("http-errors"));
class MemberService {
    constructor(memberRepository, dataSource) {
        this.memberRepository = memberRepository;
        this.dataSource = dataSource;
    }
    registerMember(name, role, monthHoliday) {
        return __awaiter(this, void 0, void 0, function* () {
            const member = yield this.memberRepository.findOne({
                where: { name: name }
            });
            if (member) {
                throw (0, http_errors_1.default)(404, "이미 존재하는 이름입니다.");
            }
            const registerMember = yield this.memberRepository.save({
                name: name,
                role: role,
                monthHoliday: monthHoliday
            });
            return registerMember;
        });
    }
    deleteMember(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const findMember = yield this.memberRepository.findOne({
                where: { id },
                relations: ['dayMembers']
            });
            if (!findMember) {
                throw (0, http_errors_1.default)(404, "존재하지 않는 멤버입니다.");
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
            yield this.memberRepository.delete(id);
            return { message: "멤버가 삭제되었습니다." };
        });
    }
    updateMember(id, updateName, updateRole, updateHoliday) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.memberRepository.update({ id: id }, { name: updateName, role: updateRole, monthHoliday: updateHoliday });
            return this.memberRepository.findOneBy({ id: id });
        });
    }
    findAllMember() {
        return __awaiter(this, void 0, void 0, function* () {
            const findAllMember = yield this.memberRepository.find();
            return findAllMember;
        });
    }
    findOneMember(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const findOneMember = yield this.memberRepository.findOneBy({
                id: id
            });
            return findOneMember;
        });
    }
}
exports.MemberService = MemberService;
