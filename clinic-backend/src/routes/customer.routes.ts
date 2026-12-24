import { Router } from "express";
import { createCutomer, getAllCustomers, getCustomerById } from "../controllers/customer.controller";

const router = Router();


router.post('/', createCutomer)
router.get('/', getAllCustomers)
router.get('/:id', getCustomerById)

export default router;