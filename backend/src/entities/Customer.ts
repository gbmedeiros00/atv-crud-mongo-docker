import "reflect-metadata";
import { Entity, ObjectIdColumn, ObjectId, Column } from "typeorm";

@Entity()
export class Customer {
    @ObjectIdColumn()
    id!: ObjectId;

    @Column("string")
    name!: string;

    @Column("string",{ unique: true })
    email!: string;
}