const mongoose = require("mongoose");
const User = require("../model/userSchema");
const Request = require("../model/requestSchema");
const { createError } = require("./authServices");

const getAllUsers = async () => {
  return User.find();
};

const getUserById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid user id");
  }
  const user = await User.findById(id);
  if (!user) {
    throw createError(404, "User not found");
  }
  return user;
};

const getUserRequests = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid user id");
  }
  const user = await User.findById(id);
  if (!user) {
    throw createError(404, "User not found");
  }
  return Request.find({ user: id }).sort({ createdAt: -1 });
};

const deleteUser = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid user id");
  }
  const user = await User.findById(id);
  if (!user) {
    throw createError(404, "User not found");
  }
  if (user.role === "ADMIN") {
    throw createError(403, "ADMIN account cannot be deleted");
  }

  const { deletedCount } = await Request.deleteMany({ user: id });
  await User.findByIdAndDelete(id);

  return { deletedRequests: deletedCount || 0 };
};

module.exports = { getAllUsers, getUserById, getUserRequests, deleteUser };
