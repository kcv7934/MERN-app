import User from "../model/userModel.js";

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists." });
    }
    const savedData = await newUser.save();
    // return res.status(200).json(savedData);
    res.status(200).json({ message: "User created successfully" });
  } catch (e) {
    return res.status(500).json({ errorMessage: e.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();
    if (!userData || userData.length === 0)
      return res.status(404).json({ message: "User data not found" });
    return res.status(200).json(userData);
  } catch (e) {
    return res.status(500).json({ errorMessage: e.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const userExists = await User.findById(id);
    if (!userExists) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(userExists);
  } catch (e) {
    res.status(500).json({ errorMessage: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const userExists = await User.findById(id);
    if (!userExists) return res.status(404).json({ message: "User not found" });
    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json({ message: "User updated successfully" });
  } catch (e) {
    res.status(500).json({ errorMessage: e.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userExists = await User.findById(id);
    if (!userExists) return res.status(404).json({ message: "User not found" });
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (e) {
    res.status(500).json({ errorMessage: e.message });
  }
};
