import express from "express";
import authRouter from "./src/routes/auth.routes.js";

const app = express();

//middlewares
app.use(express.json());

app.use("/api/auth", authRouter);

// app.get("/api", (req, res) => {
//   res.json({
//     ok: true,
//     message: "Get test",
//   });
// });

export default app;
