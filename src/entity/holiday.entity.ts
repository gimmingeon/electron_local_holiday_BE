import { Column, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Member } from "./member.entity";
import { DayMember } from "./dayMember.entity";

@Entity()
export class Holiday {
    @PrimaryGeneratedColumn({ unsigned: true })
    id!: number;

    @Column({ type: "date", unique: true })
    date!: string;

    @Column({ type: "text", default: "nonLegal" })
    holidayType!: "legal" | "nonLegal"

    @OneToMany(() => DayMember, (dayMember) => dayMember.holiday, { cascade: true })
    dayMembers!: DayMember[];
}