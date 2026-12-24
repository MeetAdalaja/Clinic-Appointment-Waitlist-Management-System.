import { CustomerInput } from "../types/customer.types";
import * as customerService from '../services/customer.service'
import { Request, Response } from "express";



// Validate and normalize customer request body
function validateCustomer(body: unknown): CustomerInput | null {
    // if body not there or not object -> return null
    if (!body || typeof body !== 'object'){
        return null;
    }


    const {name, email, phone} = body as Record<string, unknown>

    if(typeof name !== 'string' || typeof email !== 'string' || typeof phone !== 'string'){
        return null;
    }

    const data = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
    }

    if (
        !data.name ||
        !data.email ||
        !data.phone ||
        data.name.length > 100 ||
        data.email.length > 255 ||
        data.phone.length > 20 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ){
        return null;
    }
    return data;
}

// POST: Create Customer
export async function createCutomer(req: Request, res:Response): Promise<void> {
    const data = validateCustomer(req.body)
    console.log(data)

    if(!data){
        res.status(400).json({message: 'Invalid Customer data'})
        return;
    }

    const customer = await customerService.createCutomer(data)
    res.status(201).json(customer);
}