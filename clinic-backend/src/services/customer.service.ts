import pool from "../config/db";
import { Customer, CustomerInput } from "../types/customer.types";


export async function createCutomer(data: CustomerInput): Promise<Customer> {
    const result = await pool.query<Customer>(
        'INSERT INTO Customers (name, email, phone) VALUES ($1, $2, $3) RETURNING *', [data.name, data.email, data.phone]
    );

    return result.rows[0];
}