"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSourse = void 0;
const typeorm_1 = require("typeorm");
const member_entity_1 = require("./entity/member.entity");
const mate_entity_1 = require("./entity/mate.entity");
const memberCondition_entity_1 = require("./entity/memberCondition.entity");
const path_1 = __importDefault(require("path"));
const holiday_entity_1 = require("./entity/holiday.entity");
const dayMember_entity_1 = require("./entity/dayMember.entity");
exports.AppDataSourse = new typeorm_1.DataSource({
    type: 'sqlite',
    // database: "./data/holiday.sqlite",
    database: path_1.default.resolve(__dirname, '../data/holiday.sqlite'),
    entities: [member_entity_1.Member, mate_entity_1.Mate, memberCondition_entity_1.MemberCondition, holiday_entity_1.Holiday, dayMember_entity_1.DayMember],
    synchronize: true,
    logging: true,
});
