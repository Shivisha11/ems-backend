import { db } from "../config/db.js";

// Get all activity logs
export const getAllActivities = (req, res) => {
  db.query("SELECT * FROM activity_logs ORDER BY createdAt DESC", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};
