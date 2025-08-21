import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Holiday } from "./holiday.entity";
import { Member } from "./member.entity";

@Entity()
export class DayMember {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Holiday, (holiday) => holiday.dayMembers, { onDelete: "CASCADE" })
    holiday!: Holiday;

    @ManyToOne(() => Member, (member) => member.dayMembers, { onDelete: "CASCADE" })
    member!: Member;

    @Column({ type: "text", default: "nonAunnual" })
    memberType!: "annual" | "nonAunnual"

}