import { Router } from "express";
import { createCutomer } from "../controllers/customer.controller";

const router = Router();


router.post('/', createCutomer)

export default router;