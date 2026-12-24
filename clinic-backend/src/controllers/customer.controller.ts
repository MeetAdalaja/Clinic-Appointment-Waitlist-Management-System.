import { CustomerInput } from "../types/customer.types";
import * as customerService from '../services/customer.service'
import { Request, Response } from "express";
import { error } from "node:console";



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


// GET: get all Customers
export async function getAllCustomers(req: Request, res:Response): Promise<void> {
    const allCustomers = await customerService.getAllCustomers()
    res.status(200).json(allCustomers);
}

// GET: Customer by ID
export async function getCustomerById(req: Request<{id: string}>, res: Response): Promise<void>{
    const id = req.params.id 

    if (!id){
        res.status(400).json({
            error: 'ID is required'
        })
        return
    }
    const customerById = await customerService.getCustomerById(id)

    if(!customerById){
        res.status(404).json({
            message: 'Customer not found'
        })
    }
    res.status(200).json(customerById)
}