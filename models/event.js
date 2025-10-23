import { db } from "../config/db.js";

export const createEvent = (event, callback) => {
  const { title, description, date } = event;
  db.query(
    "INSERT INTO events (title, description, date) VALUES (?, ?, ?)",
    [title, description, date],
    callback
  );
};

// getAllEvents, getEventById, updateEvent, deleteEvent
