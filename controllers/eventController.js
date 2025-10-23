import { db } from "../config/db.js";

// Get all events
export const getAllEvents = (req, res) => {
  db.query("SELECT * FROM events", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// Get event by id
export const getEventById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM events WHERE id=?", [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
};

// Create event
export const createEvent = (req, res) => {
  const { title, description, date } = req.body;
  db.query("INSERT INTO events (title,description,date) VALUES (?,?,?)",
    [title,description,date], (err, results) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Event created", id: results.insertId });
    });
};

// Update event
export const updateEvent = (req, res) => {
  const { id } = req.params;
  const { title, description, date } = req.body;
  db.query("UPDATE events SET title=?, description=?, date=? WHERE id=?",
    [title,description,date,id], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Event updated" });
    });
};

// Delete event and related bookings
export const deleteEvent = (req, res) => {
  const { id } = req.params;
  // Delete bookings linked to this event
  db.query("DELETE FROM bookings WHERE eventId=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    // Delete event itself
    db.query("DELETE FROM events WHERE id=?", [id], (err2) => {
      if (err2) return res.status(500).json(err2);
      res.json({ message: "Event and related bookings deleted" });
    });
  });
};
