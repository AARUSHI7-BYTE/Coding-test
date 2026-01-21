import express from "express";
import { addProduct, getProducts } from "../controllers/products.controller.js";

const router = express.Router();

router.post("/", addProduct);
router.get("/", getProducts);

export default router;