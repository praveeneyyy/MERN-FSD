const argon2 = require('argon2');
const mongoose = require('mongoose');
const User = require('../model/userSchema');
const { AppError } = require('../middleware/errorMiddleware');

const ALLOWED_FIELDS = new Set(['name', 'email', 'password', 'age']);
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

function rejectDisallowedFields(payload) {
    for (const key of Object.keys(payload)) {
        if (!ALLOWED_FIELDS.has(key)) {
            throw new AppError(400, `Field '${key}' is not allowed`);
        }
    }
}

function validateObjectId(id) {
    if (!mongoose.isValidObjectId(id)) {
        throw new AppError(400, 'Invalid MongoDB ID');
    }
}

function validateName(name) {
    if (typeof name !== 'string' || name.trim().length === 0) {
        throw new AppError(
            400,
            'name is required, must be a string, and cannot be empty or whitespace'
        );
    }
    return name.trim();
}

function validateEmail(email) {
    if (typeof email !== 'string') {
        throw new AppError(400, 'email must be a string');
    }
    const normalized = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalized)) {
        throw new AppError(400, 'email must be a valid email address');
    }
    return normalized;
}

function validatePassword(password) {
    if (typeof password !== 'string') {
        throw new AppError(400, 'password must be a string');
    }
    const hasMinLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasSpecial = /[^A-Za-z0-9\s]/.test(password);

    if (!hasMinLength || !hasUpper || !hasLower || !hasSpecial) {
        throw new AppError(
            400,
            'password must be at least 8 characters and include uppercase, lowercase, and a special character'
        );
    }
    return password;
}

function validateAge(age) {
    if (typeof age !== 'number' || !Number.isInteger(age) || age <= 18) {
        throw new AppError(
            400,
            'age must be a whole number strictly greater than 18 (strings and decimals are not allowed)'
        );
    }
    return age;
}

async function hashPassword(plainPassword) {
    return argon2.hash(plainPassword, { type: argon2.argon2id });
}

async function addUser(payload) {
    ensurePlainObject(payload);
    rejectDisallowedFields(payload);

    if (
        payload.name === undefined ||
        payload.email === undefined ||
        payload.password === undefined ||
        payload.age === undefined
    ) {
        throw new AppError(400, 'name, email, password, and age are required');
    }

    const name = validateName(payload.name);
    const email = validateEmail(payload.email);
    const password = validatePassword(payload.password);
    const age = validateAge(payload.age);
    const passwordHash = await hashPassword(password);

    const created = await User.create({
        name,
        email,
        passwordHash,
        age,
        role: 'user',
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
    rejectDisallowedFields(payload);

    const keys = Object.keys(payload);
    if (keys.length === 0) {
        throw new AppError(400, 'At least one editable field must be provided');
    }

    const updates = {};
    if (payload.name !== undefined) updates.name = validateName(payload.name);
    if (payload.email !== undefined) updates.email = validateEmail(payload.email);
    if (payload.age !== undefined) updates.age = validateAge(payload.age);
    if (payload.password !== undefined) {
        const validPassword = validatePassword(payload.password);
        updates.passwordHash = await hashPassword(validPassword);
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