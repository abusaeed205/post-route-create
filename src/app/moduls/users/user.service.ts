import type userType from "./user.interface.js";
import { UserModel } from "./user.models.js";

const createUserService = async (payload: userType) => {
  const newUser = await UserModel.create(payload);
  return newUser;
};

const getUserService = async () => {
  const getUser = await UserModel.find();
  return getUser;
};

export const UserServices = { createUserService, getUserService };
