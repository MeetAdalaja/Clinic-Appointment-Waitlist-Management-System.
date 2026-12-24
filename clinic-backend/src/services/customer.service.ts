import pool from "../config/db";
import { Customer, CustomerInput } from "../types/customer.types";

// POST: Create Customer
export async function createCutomer(data: CustomerInput): Promise<Customer> {
    const result = await pool.query<Customer>(
        'INSERT INTO Customers (name, email, phone) VALUES ($1, $2, $3) RETURNING *', [data.name, data.email, data.phone]
    );

    return result.rows[0];
}

// GET: get all Customers
export async function getAllCustomers(): Promise<Customer[]> {
    const result = await pool.query<Customer>(
        'SELECT * from Customers ORDER BY created_at DESC'
    );

    return result.rows;
}

// GET: Customer by ID
export async function getCustomerById(id: string): Promise<Customer | null> {
    const result = await pool.query<Customer>(
        'SELECT * from Customers WHERE id = $1', [id]
    );
    return result.rows[0] ?? null;
}
