import { PractitionerInput } from "../types/practitioner.types";
import * as practitionerService from '../services/practitioner.service'
import { Request, Response } from "express";
import { error } from "node:console";



// Validate and normalize practitioner request body
function validatePractitioner(body: unknown): PractitionerInput | null {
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

// GET: get all Practitioners
export async function getAllPractitioners(req: Request, res:Response): Promise<void> {
    const allPractitioners = await practitionerService.getAllPractitioners()
    res.status(200).json(allPractitioners);
}

// GET: Practitioner by ID
export async function getPractitionerById(req: Request<{id: string}>, res: Response): Promise<void>{
    const id = req.params.id 

    if (!id){
        res.status(400).json({
            error: 'ID is required'
        })
        return
    }
    const practitionerById = await practitionerService.getPractitionerById(id)

    if(!practitionerById){
        res.status(404).json({
            message: 'Practitioner not found'
        })
    }
    res.status(200).json(practitionerById)
}