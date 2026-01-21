import express from "express";
import {
  createOrder,
  getAllOrders,
  cancelOrder,
  changeStatus
} from "../controllers/orders.controller.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.delete("/:orderId", cancelOrder);
router.patch("/change-status/:orderId", changeStatus);

export default router;