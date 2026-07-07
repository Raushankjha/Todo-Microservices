import User from '../models/user.model.js';
import { comparePassword } from '../utils/cryptoUtil.js';

export const createUser = async (userData) => {
  return await User.create(userData);
};
export const getAllUser = async () => {
  return await User.find();
};
export const loginUserCheck = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');
  const genericError = { isSuccess: false, message: "Invalid email or password" };

  if (!user) {
    return genericError; 
  }

  const isPasswordCorrect = await comparePassword(password, user.password);
  
  if (!isPasswordCorrect) {
    return genericError;
  }

  return { isSuccess: true, user };
};
