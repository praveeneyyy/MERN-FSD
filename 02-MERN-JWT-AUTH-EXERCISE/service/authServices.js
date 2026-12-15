const User = require("../model/userSchema");
const generateToken = require("../utils/generateToken");

const createError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const toSafeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  age: user.age,
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const registerUser = async ({ name, email, password, age }) => {
  const user = new User({
    name,
    email,
    password,
    age,
    role: "USER",
  });
  await user.save();
  return toSafeUser(user);
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw createError(400, "Email and password are required");
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user) {
    throw createError(404, "User not found with this email");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw createError(401, "Incorrect password");
  }

  const token = generateToken(user._id.toString());
  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      role: user.role,
    },
  };
};

module.exports = { registerUser, loginUser, createError };
