import {
    Column,
    Entity,
    ManyToMany,
    OneToMany,
    PrimaryGeneratedColumn,
} from "typeorm";
import { Holiday } from "./holiday.entity";
import { DayMember } from "./dayMember.entity";

@Entity()
export class Member {
    @PrimaryGeneratedColumn({ unsigned: true })
    id!: number;

    @Column({ type: 'varchar', nullable: false, unique: true })
    name!: string;

    @Column({ type: "int", nullable: false, unsigned: true, default: 0 })
    holiday_count!: number;

    @Column({ type: "int", nullable: false, default: 0 })
    monthHoliday!: number;

    @Column({ type: 'varchar', nullable: true, default: "사회복지사" })
    role!: string;

    @OneToMany(() => DayMember, (dayMember) => dayMember.member)
    dayMembers!: DayMember[];
}