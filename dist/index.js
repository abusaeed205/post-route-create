import express, {} from "express";
import cors from "cors";
import dotenv from "dotenv";
import { userRoute } from "./app/moduls/users/user.route.js";
const app = express();
// middleware
app.use(express.json());
app.use(cors());
dotenv.config();
app.use("/app/users", userRoute);
app.get("/", (req, res) => {
    res.send("Hello World!");
});
export default app;
//# sourceMappingURL=index.js.map