import { db } from "../config/db.js";

export const createUser = (user, callback) => {
  const { name, email, role, password } = user;
  db.query(
    "INSERT INTO users (name, email, role, password) VALUES (?, ?, ?, ?)",
    [name, email, role, password],
    callback
  );
};

// other queries: getAllUsers, getUserById, updateUser, deleteUser
