import { Router } from "express";
import { getAllPractitioners, getPractitionerById } from "../controllers/practitioner.controller";

const router = Router();


router.get('/', getAllPractitioners)
router.get('/:id', getPractitionerById)

export default router;