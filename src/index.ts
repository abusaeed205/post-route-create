import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import dotenv from "dotenv";
import { userRoute } from "./app/moduls/users/user.route.js";
const app: Application = express();

// middleware
app.use(express.json());
app.use(cors());
dotenv.config();

app.use("/app/users", userRoute);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

export default app;
