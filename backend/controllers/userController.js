import User from "../modal/userModel.js";

// ADD
export const addUser = async (req,res)=>{
  const user = new User(req.body);
  const data = await user.save();
  res.json(data);
};

// GET
export const getUsers = async (req,res)=>{
  const users = await User.find();
  res.json(users);
};

// UPDATE
export const updateUser = async (req,res)=>{
  const user = await User.findByIdAndUpdate(req.params.id, req.body,{new:true});
  res.json(user);
};

// DELETE
export const deleteUser = async (req,res)=>{
  await User.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});
};