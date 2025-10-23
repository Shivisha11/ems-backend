import { db } from "../config/db.js";

export const logActivity = (action, entity, entityId, userId, callback) => {
  db.query(
    "INSERT INTO activity_logs (action, entity, entityId, userId, createdAt) VALUES (?, ?, ?, ?, NOW())",
    [action, entity, entityId, userId],
    callback
  );
};

// getActivityLogs
