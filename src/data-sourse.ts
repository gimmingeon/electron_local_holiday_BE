import { DataSource } from "typeorm";
import { Member } from "./entity/member.entity";
import { Mate } from "./entity/mate.entity";
import { MemberCondition } from "./entity/memberCondition.entity";
import path from "path";
import { Holiday } from "./entity/holiday.entity";
import { DayMember } from "./entity/dayMember.entity";

export const AppDataSourse = new DataSource({
    type: 'sqlite',
    // database: "./data/holiday.sqlite",
    database: path.resolve(__dirname, '../data/holiday.sqlite'),
    entities: [Member, Mate, MemberCondition, Holiday, DayMember],
    synchronize: true,
    logging: true,
})