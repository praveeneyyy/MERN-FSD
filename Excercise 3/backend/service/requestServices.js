const mongoose = require("mongoose");
const Request = require("../model/requestSchema");
const { createError } = require("./authServices");

const EDITABLE_FIELDS = ["loanType", "amount", "tenureMonths", "purpose"];

const assertFieldTypes = (fields) => {
  for (const key of ["loanType", "purpose"]) {
    if (Object.hasOwn(fields, key) && typeof fields[key] !== "string") {
      throw createError(400, `${key} must be a string`);
    }
  }
  for (const key of ["amount", "tenureMonths"]) {
    if (Object.hasOwn(fields, key) && !Number.isFinite(fields[key])) {
      throw createError(400, `${key} must be a number`);
    }
  }
};

const createRequest = async (body, userId) => {
  assertFieldTypes(body || {});
  const { loanType, amount, tenureMonths, purpose } = body || {};
  const request = new Request({
    user: userId,
    loanType,
    amount,
    tenureMonths,
    purpose,
    status: "PENDING",
  });
  await request.save();
  return request;
};

const getMyRequests = async (userId) => {
  return Request.find({ user: userId }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
  return Request.find()
    .populate("user", "name email role")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 });
};

const getRequestById = async (id, requestingUser) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid request id");
  }

  const request = await Request.findById(id)
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");

  if (!request) {
    throw createError(404, "Request not found");
  }

  const isOwner = request.user && request.user._id.equals(requestingUser._id);
  if (requestingUser.role !== "ADMIN" && !isOwner) {
    throw createError(403, "Access denied: you can only access your own requests");
  }

  return request;
};

const updateRequest = async (id, body, requestingUser) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid request id");
  }

  const request = await Request.findById(id);
  if (!request) {
    throw createError(404, "Request not found");
  }

  if (!request.user.equals(requestingUser._id)) {
    throw createError(403, "Access denied: only the owner can edit or cancel this request");
  }

  if (request.status !== "PENDING") {
    throw createError(409, `Request is already ${request.status} and cannot be changed`);
  }

  const updates = body || {};
  const keys = Object.keys(updates);
  if (keys.length === 0) {
    throw createError(400, "No fields provided to update");
  }

  const invalidKeys = keys.filter((k) => !EDITABLE_FIELDS.includes(k));
  if (invalidKeys.length > 0) {
    throw createError(400, "Only loanType, amount, tenureMonths and purpose can be edited");
  }

  assertFieldTypes(updates);
  for (const key of keys) {
    request[key] = updates[key];
  }

  await request.save();
  return request;
};

const cancelRequest = async (id, requestingUser) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid request id");
  }

  const request = await Request.findById(id);
  if (!request) {
    throw createError(404, "Request not found");
  }

  if (!request.user.equals(requestingUser._id)) {
    throw createError(403, "Access denied: only the owner can edit or cancel this request");
  }

  if (request.status !== "PENDING") {
    throw createError(409, `Request is already ${request.status} and cannot be changed`);
  }

  request.status = "CANCELLED";
  await request.save();
  return request;
};

const decideRequest = async (id, body, adminUser) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(400, "Invalid request id");
  }

  const request = await Request.findById(id);
  if (!request) {
    throw createError(404, "Request not found");
  }

  if (request.status !== "PENDING") {
    throw createError(409, `Request is already ${request.status} and cannot be changed`);
  }

  const { status, remarks } = body || {};
  if (status !== "APPROVED" && status !== "REJECTED") {
    throw createError(400, "Status must be APPROVED or REJECTED");
  }

  if (status === "REJECTED" && (!remarks || !String(remarks).trim())) {
    throw createError(400, "Remarks are required when rejecting a request");
  }

  request.status = status;
  request.reviewedBy = adminUser._id;
  request.reviewedAt = new Date();
  if (remarks !== undefined) {
    request.remarks = remarks;
  }

  await request.save();
  return request;
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateRequest,
  cancelRequest,
  decideRequest,
};
