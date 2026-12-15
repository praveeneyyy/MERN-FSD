const requestServices = require("../service/requestServices");

const createRequest = async (req, res, next) => {
  try {
    const request = await requestServices.createRequest(req.body, req.user._id);
    return res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: request,
    });
  } catch (err) {
    return next(err);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    const requests = await requestServices.getMyRequests(req.user._id);
    return res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (err) {
    return next(err);
  }
};

const getAllRequests = async (_req, res, next) => {
  try {
    const requests = await requestServices.getAllRequests();
    return res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (err) {
    return next(err);
  }
};

const getRequestById = async (req, res, next) => {
  try {
    const request = await requestServices.getRequestById(req.params.id, req.user);
    return res.status(200).json({
      success: true,
      message: "Request fetched successfully",
      data: request,
    });
  } catch (err) {
    return next(err);
  }
};

const updateRequest = async (req, res, next) => {
  try {
    const request = await requestServices.updateRequest(req.params.id, req.body, req.user);
    return res.status(200).json({
      success: true,
      message: "Request updated successfully",
      data: request,
    });
  } catch (err) {
    return next(err);
  }
};

const cancelRequest = async (req, res, next) => {
  try {
    const request = await requestServices.cancelRequest(req.params.id, req.user);
    return res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      data: request,
    });
  } catch (err) {
    return next(err);
  }
};

const decideRequest = async (req, res, next) => {
  try {
    const request = await requestServices.decideRequest(req.params.id, req.body, req.user);
    const message =
      request.status === "APPROVED"
        ? "Request approved successfully"
        : "Request rejected successfully";
    return res.status(200).json({
      success: true,
      message,
      data: request,
    });
  } catch (err) {
    return next(err);
  }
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
