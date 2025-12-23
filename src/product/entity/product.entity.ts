import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity({ name: "product_table" })
export class Product {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ name: "product_name" })
    name: string

    @Column({ name: "product_description", type: "text", nullable: true })
    description: string

    @Column({ name: "product_price", type: "decimal", precision: 10, scale: 2 })
    price: number

    @Column({ name: "product_stock" })
    stock: number
}