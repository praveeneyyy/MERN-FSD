const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../model/userSchema');
const { AppError } = require('../middleware/errorMiddleware');

const ALLOWED_FIELDS = new Set(['name', 'email', 'password', 'age', 'role']);
const ALLOWED_ROLES = new Set(['USER', 'ADMIN']);
const EMAIL_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

function toPublicUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function ensurePlainObject(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new AppError(400, 'Request body must be a JSON object');
  }
}

function collectDisallowedFields(payload, errors) {
  for (const key of Object.keys(payload)) {
    if (!ALLOWED_FIELDS.has(key)) {
      errors.push(`Field '${key}' is not allowed`);
    }
  }
}

function validateObjectId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError(400, 'Invalid MongoDB ID');
  }
}

function validateName(name, errors) {
  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and cannot be empty');
    return null;
  }
  return name.trim();
}

function validateEmail(email, errors) {
  if (typeof email !== 'string') {
    errors.push('Email must be a valid email address');
    return null;
  }
  const normalized = email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(normalized)) {
    errors.push('Email must be a valid email address');
    return null;
  }
  return normalized;
}

function validatePassword(password, errors) {
  if (typeof password !== 'string') {
    errors.push('Password must be a string');
    return null;
  }
  let valid = true;
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
    valid = false;
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain an uppercase letter');
    valid = false;
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain a lowercase letter');
    valid = false;
  }
  if (!/[^A-Za-z0-9\s]/.test(password)) {
    errors.push('Password must contain a special character');
    valid = false;
  }
  return valid ? password : null;
}

function validateAge(age, errors) {
  if (typeof age !== 'number' || !Number.isInteger(age) || age < 18) {
    errors.push('Age must be 18 or above');
    return null;
  }
  return age;
}

function validateRole(role, errors) {
  if (typeof role !== 'string' || !ALLOWED_ROLES.has(role)) {
    errors.push('Role must be USER or ADMIN');
    return null;
  }
  return role;
}

async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, 10);
}

async function addUser(payload) {
  ensurePlainObject(payload);

  const errors = [];
  collectDisallowedFields(payload, errors);

  const name =
    payload.name === undefined
      ? (errors.push('Name is required'), null)
      : validateName(payload.name, errors);

  const email =
    payload.email === undefined
      ? (errors.push('Email is required'), null)
      : validateEmail(payload.email, errors);

  const password =
    payload.password === undefined
      ? (errors.push('Password is required'), null)
      : validatePassword(payload.password, errors);

  const age =
    payload.age === undefined
      ? (errors.push('Age is required'), null)
      : validateAge(payload.age, errors);

  const role =
    payload.role === undefined ? 'USER' : validateRole(payload.role, errors);

  if (errors.length > 0) {
    throw new AppError(400, 'Validation failed', errors);
  }

  const hashedPassword = await hashPassword(password);

  const created = await User.create({
    name,
    email,
    password: hashedPassword,
    age,
    role,
  });

  return toPublicUser(created);
}

async function getAllUsers() {
  const users = await User.find().lean();
  return users.map(toPublicUser);
}

async function getAUser(id) {
  validateObjectId(id);
  const user = await User.findById(id).lean();
  if (!user) {
    throw new AppError(404, 'User not found');
  }
  return toPublicUser(user);
}

async function updateUser(id, payload) {
  validateObjectId(id);
  ensurePlainObject(payload);

  const keys = Object.keys(payload);
  if (keys.length === 0) {
    throw new AppError(400, 'At least one editable field must be provided');
  }

  const errors = [];
  collectDisallowedFields(payload, errors);

  const updates = {};
  if (payload.name !== undefined) updates.name = validateName(payload.name, errors);
  if (payload.email !== undefined) updates.email = validateEmail(payload.email, errors);
  if (payload.age !== undefined) updates.age = validateAge(payload.age, errors);
  if (payload.role !== undefined) updates.role = validateRole(payload.role, errors);
  if (payload.password !== undefined) {
    const validPassword = validatePassword(payload.password, errors);
    if (validPassword) {
      updates.password = await hashPassword(validPassword);
    }
  }

  if (errors.length > 0) {
    throw new AppError(400, 'Validation failed', errors);
  }

  const updated = await User.findByIdAndUpdate(id, updates, {
    returnDocument: 'after',
    runValidators: true,
  }).lean();

  if (!updated) {
    throw new AppError(404, 'User not found');
  }

  return toPublicUser(updated);
}

async function deleteUser(id) {
  validateObjectId(id);
  const deleted = await User.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(404, 'User not found');
  }
}

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
};
