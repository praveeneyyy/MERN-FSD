const authServices = require("../service/authServices");

const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000,
});

const register = async (req, res, next) => {
  try {
    const data = await authServices.registerUser(req.body || {});
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      _id: data._id,
      data,
    });
  } catch (err) {
    return next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { token, user } = await authServices.loginUser(req.body || {});
    res.cookie("token", token, getCookieOptions());
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};

const logout = (_req, res) => {
  const { maxAge: _maxAge, ...clearOpts } = getCookieOptions();
  res.clearCookie("token", { ...clearOpts, path: "/" });
  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

const me = (req, res) => {
  return res.status(200).json({
    success: true,
    _id: req.user._id,
    data: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      age: req.user.age,
      role: req.user.role,
    },
  });
};

module.exports = { register, login, logout, me };
