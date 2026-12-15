const userServices = require("../service/userServices");

const getAllUsers = async (_req, res, next) => {
  try {
    const users = await userServices.getAllUsers();
    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users,
    });
  } catch (err) {
    return next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userServices.getUserById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};

const getUserRequests = async (req, res, next) => {
  try {
    const requests = await userServices.getUserRequests(req.params.id);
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

const deleteUser = async (req, res, next) => {
  try {
    const { deletedRequests } = await userServices.deleteUser(req.params.id);
    return res.status(200).json({
      success: true,
      message: "User and their requests deleted successfully",
      deletedRequests,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { getAllUsers, getUserById, getUserRequests, deleteUser };
