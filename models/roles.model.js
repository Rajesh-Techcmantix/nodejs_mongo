import mongoose from "mongoose";

const rolesSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
  },
  { timestamps: true }
);

const Roles = mongoose.model("Roles", rolesSchema);

export default Roles;
