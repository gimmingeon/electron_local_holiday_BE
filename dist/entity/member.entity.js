"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Member = void 0;
const typeorm_1 = require("typeorm");
const dayMember_entity_1 = require("./dayMember.entity");
let Member = class Member {
};
exports.Member = Member;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ unsigned: true }),
    __metadata("design:type", Number)
], Member.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: false, unique: true }),
    __metadata("design:type", String)
], Member.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: false, unsigned: true, default: 0 }),
    __metadata("design:type", Number)
], Member.prototype, "holiday_count", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: false, default: 0 }),
    __metadata("design:type", Number)
], Member.prototype, "monthHoliday", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true, default: "사회복지사" }),
    __metadata("design:type", String)
], Member.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => dayMember_entity_1.DayMember, (dayMember) => dayMember.member),
    __metadata("design:type", Array)
], Member.prototype, "dayMembers", void 0);
exports.Member = Member = __decorate([
    (0, typeorm_1.Entity)()
], Member);
