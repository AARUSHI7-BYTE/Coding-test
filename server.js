import express from "express"
const app = express();

app.use(express.json());


app.use("/products",productsRoutes );
app.use("/orders", ordersRoutes);
app.use("/analytics", analyticsRoutes );

app.listen(3000, () => console.log("Server running on port 3000"));