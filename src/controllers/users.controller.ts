import { Request, Response } from "express";
import { users, User } from "../models/user.model";

// GET /users - Get all users
export const getAllUsers = (req: Request, res: Response): void => {
  res.json(users);
};

// GET /users/:id - Get a single user by ID
export const getUserById = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user);
};

// POST /users - Create a new user
export const createUser = (req: Request, res: Response): void => {
  const { name, email, username, phone, role, avatar, bio } = req.body;

  // Validate required fields
  if (!name || !email || !username || !phone || !role) {
    res.status(400).json({ 
      error: "Missing required fields",
      required: ["name", "email", "username", "phone", "role"]
    });
    return;
  }

  // Validate role
  if (role !== "host" && role !== "guest") {
    res.status(400).json({ 
      error: "Invalid role. Must be 'host' or 'guest'" 
    });
    return;
  }

  // Generate new ID
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

  const newUser: User = {
    id: newId,
    name,
    email,
    username,
    phone,
    role,
    avatar,
    bio
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// PUT /users/:id - Update an existing user
export const updateUser = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const { name, email, username, phone, role, avatar, bio } = req.body;

  // Validate role if provided
  if (role && role !== "host" && role !== "guest") {
    res.status(400).json({ 
      error: "Invalid role. Must be 'host' or 'guest'" 
    });
    return;
  }

  // Update user with provided fields
  users[userIndex] = {
    ...users[userIndex],
    ...(name && { name }),
    ...(email && { email }),
    ...(username && { username }),
    ...(phone && { phone }),
    ...(role && { role }),
    ...(avatar !== undefined && { avatar }),
    ...(bio !== undefined && { bio })
  };

  res.json(users[userIndex]);
};

// DELETE /users/:id - Delete a user
export const deleteUser = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const deletedUser = users.splice(userIndex, 1)[0];
  res.json({ 
    message: "User deleted successfully",
    user: deletedUser 
  });
};