import pool from "../config/db";
import { Practitioner, PractitionerInput } from "../types/practitioner.types";

// GET: get all Practitioners
export async function getAllPractitioners(): Promise<Practitioner[]> {
    const result = await pool.query<Practitioner>(
        'SELECT p.staff_id, p.is_active, s.name, s.email, s.phone, s.role, s.created_at from Practitioners p join staff s on p.staff_id = s.id '
    );

    return result.rows;
}

// GET: Practitioner by ID
export async function getPractitionerById(id: string): Promise<Practitioner | null> {
    const result = await pool.query<Practitioner>(
        'SELECT * from Practitioners WHERE id = $1', [id]
    );
    return result.rows[0] ?? null;
}
