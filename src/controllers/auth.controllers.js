import User from "../models/User.js";

const getUsers = async (req, res) => {
  const users = await User.find();

  return res.status(200).json({
    ok: true,
    users,
  });
};

const register = async (req, res) => {};

export { getUsers, register };
