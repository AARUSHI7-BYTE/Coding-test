import { readDB, writeDB } from "../utils/db.js";

export const createOrder = (req, res) => {
  const { productId, quantity } = req.body;
  const db = readDB();

  const product = db.products.find((p) => p.id == productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  if (product.stock === 0 || quantity > product.stock) {
    return res.status(400).json({ message: "Insufficient stock" });
  }

  const totalAmount = product.price * quantity;

  const order = {
    id: Date.now(),
    productId,
    quantity,
    totalAmount,
    status: "placed",
    createdAt: new Date().toISOString().slice(0, 10)
  };

  db.orders.push(order);
  product.stock -= quantity;

  writeDB(db);

  res.status(201).json({
    message: "Order created",
    data: order
  });
};

export const getAllOrders = (req, res) => {
  const db = readDB();
  res.json(db.orders);
};

export const cancelOrder = (req, res) => {
  const { orderId } = req.params;
  const db = readDB();

  const order = db.orders.find((o) => o.id == orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });

  if (order.status === "cancelled")
    return res.status(400).json({ message: "Order already cancelled" });

  const today = new Date().toISOString().slice(0, 10);
  if (order.createdAt !== today)
    return res.status(400).json({
      message: "Cancellation allowed only on same day"
    });

  order.status = "cancelled";

  const product = db.products.find((p) => p.id == order.productId);
  product.stock += order.quantity;

  writeDB(db);

  res.json({
    message: "Order cancelled",
    data: order
  });
};

export const changeStatus = (req, res) => {
  const { orderId } = req.params;
  const db = readDB();

  const order = db.orders.find((o) => o.id == orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });

  if (order.status === "cancelled" || order.status === "delivered") {
    return res.status(400).json({ message: "Status cannot be changed" });
  }

  const flow = ["placed", "shipped", "delivered"];
  const currentIndex = flow.indexOf(order.status);

  order.status = flow[currentIndex + 1];
  writeDB(db);

  res.json({
    message: "Order status updated",
    data: order
  });
};