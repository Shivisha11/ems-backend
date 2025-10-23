import { db } from "../config/db.js";

// Get all bookings
export const getAllBookings = (req, res) => {
  db.query("SELECT * FROM bookings", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// Get booking by id
export const getBookingById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM bookings WHERE id=?", [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
};

// Create booking
export const createBooking = (req, res) => {
  const { userId, eventId, status } = req.body;
  db.query("INSERT INTO bookings (userId,eventId,status) VALUES (?,?,?)",
    [userId,eventId,status], (err, results) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Booking created", id: results.insertId });
    });
};

// Update booking
export const updateBooking = (req, res) => {
  const { id } = req.params;
  const { userId, eventId, status } = req.body;
  db.query("UPDATE bookings SET userId=?, eventId=?, status=? WHERE id=?",
    [userId,eventId,status,id], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Booking updated" });
    });
};

// Delete booking
export const deleteBooking = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM bookings WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Booking deleted" });
  });
};
