const userService = require('../Service/userServices');

async function addUser(req, res) {
    const user = await userService.addUser(req.body);
    return res.status(201).json(user);
}

async function getAllUsers(_req, res) {
    const users = await userService.getAllUsers();
    return res.status(200).json(users);
}

async function getAUser(req, res) {
    const user = await userService.getAUser(req.params.id);
    return res.status(200).json(user);
}

async function updateUser(req, res) {
    const user = await userService.updateUser(req.params.id, req.body);
    return res.status(200).json(user);
}

async function deleteUser(req, res) {
    await userService.deleteUser(req.params.id);
    return res.status(204).send();
}

module.exports = {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser,
};