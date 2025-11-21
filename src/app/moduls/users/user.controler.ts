import type { Request, Response } from "express";
import { UserServices } from "./user.service.js";

const createUsserController = async (req: Request, res: Response) => {
  try {
    const userData = req.body;
    const user = await UserServices.createUserService(userData);
    res.status(200).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
};

const getUserController = async (req: Request, res: Response) => {
  try {
    const user = await UserServices.getUserService();
    res.status(200).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
};

export const UserController = { createUsserController, getUserController };
