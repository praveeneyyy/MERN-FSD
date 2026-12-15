const mongoose = require("mongoose");
const User = require("../model/userSchema");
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

const updateUser = async (id, body, requestingUser) => {
  const updates = body || {};

  if (
    requestingUser.role !== "ADMIN" &&
    Object.prototype.hasOwnProperty.call(updates, "role")
  ) {
    throw createError(403, "Only ADMIN can change a role");
  }

  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid user id");
  }

  if (Object.keys(updates).length === 0) {
    throw createError(400, "No fields provided to update");
  }

  const user = await User.findById(id);
  if (!user) {
    throw createError(404, "User not found");
  }

  const allowedFields = ["name", "email", "password", "age"];
  if (requestingUser.role === "ADMIN") {
    allowedFields.push("role");
  }

  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      user[field] = updates[field];
    }
  }

  await user.save();

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    role: user.role,
  };
};

const deleteUser = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid user id");
  }
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw createError(404, "User not found");
  }
  return user;
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
