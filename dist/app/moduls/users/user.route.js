import express, {} from "express";
import { UserController } from "./user.controler.js";
const router = express.Router();
router.post("/createUser", UserController.createUsserController);
router.get("/getUser", UserController.getUserController);
export const userRoute = router;
//# sourceMappingURL=user.route.js.map