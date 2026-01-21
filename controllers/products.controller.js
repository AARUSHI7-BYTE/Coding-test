import { readDB, writeDB } from "../utils/db.js";

export const addProduct = (req, res) => {
  const db = readDB();

  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price,
    stock: req.body.stock
  };

  db.products.push(newProduct);
  writeDB(db);

  res.status(201).json({
    message: "Product added",
    data: newProduct
  });
};

export const getProducts = (req, res) => {
  const db = readDB();
  res.json({
    total: db.products.length,
    data: db.products
  });
};