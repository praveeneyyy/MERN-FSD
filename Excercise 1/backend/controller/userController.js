const userService = require('../Service/userServices');

async function addUser(req, res) {
  const user = await userService.addUser(req.body);
  return res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: user,
  });
}

async function getAllUsers(_req, res) {
  const users = await userService.getAllUsers();
  return res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
}

async function getAUser(req, res) {
  const user = await userService.getAUser(req.params.id);
  return res.status(200).json({
    success: true,
    data: user,
  });
}

async function updateUser(req, res) {
  const user = await userService.updateUser(req.params.id, req.body);
  return res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: user,
  });
}

async function deleteUser(req, res) {
  await userService.deleteUser(req.params.id);
  return res.status(200).json({
    success: true,
    message: 'User deleted successfully',
  });
}

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
};
