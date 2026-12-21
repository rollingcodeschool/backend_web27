import mongoose from "mongoose";

const MONGO_URI =
  "mongodb+srv://web27:7i0EIBcyQc5jVjmv@cluster0.l1z9yvt.mongodb.net/web27_api";

export const dbConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Base de datos conectada");
  } catch (error) {
    console.error("Error de conexión", error);
  }
};
