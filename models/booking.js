import { db } from "../config/db.js";

export const createBooking = (booking, callback) => {
  const { userId, eventId, status } = booking;
  db.query(
    "INSERT INTO bookings (userId, eventId, status) VALUES (?, ?, ?)",
    [userId, eventId, status],
    callback
  );
};

// getAllBookings, getBookingById, updateBooking, deleteBooking
