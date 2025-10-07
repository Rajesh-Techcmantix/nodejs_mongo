import express from "express";
import customerRoutes from "./routes/customers.routes.js";
import authRoutes from "./routes/authRoutes.js";
import rolesRoutes from "./routes/roles.routes.js";
import connectDB from "./config/db.js";

const app = express();
app.use(express.json());

connectDB();

app.use("/auth", authRoutes);
app.use("/customers", customerRoutes);
app.use("/roles", rolesRoutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
