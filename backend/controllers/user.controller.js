import { createUser, getAllUser , loginUserCheck} from '../services/user.service.js';
import { generateToken, hashPassword } from '../utils/cryptoUtil.js';
import { registerValidation } from '../validations/user.validation.js';

export const registerUser = async (req, res) => {
  try {
    const { error } = registerValidation.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const {password} = req.body;
    const hashedPassword = await hashPassword(password);

    const user = await createUser({
      ...req.body,
      password:hashedPassword
    });

    res.status(201).json({
      message: 'User registered successfully',
      data: user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await getAllUser();

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        isSuccess: false,
        message: "Email and password are required fields"
      });
    }

    const result = await loginUserCheck(email, password);

    if (!result.isSuccess) {
      return res.status(401).json({
        isSuccess: false,
        message: result.message
      });
    }

    const token = generateToken({ 
      id: result.user._id.toString(),
      email: result.user.email,
    });;

    const userResponse = result.user.toObject();
    delete userResponse.password;

    res.status(200).json({
      isSuccess: true,
      message: "Login successful",
      token,
      data: userResponse
    });

  } catch (error) {
    console.error("Login Error:", error); 

    res.status(500).json({
      isSuccess: false,
      message: "An internal server error occurred" 
    });
  }
};