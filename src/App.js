import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    name: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.date ||
      !formData.time ||
      !formData.name ||
      !formData.email
    ) {
      setError("Please fill all required fields.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container">
        <h1>Reservation Confirmed!</h1>
        <p>Thank you for booking with Little Lemon.</p>

        <p>Date: {formData.date}</p>
        <p>Time: {formData.time}</p>
        <p>Guests: {formData.guests}</p>

        <button onClick={() => setSubmitted(false)}>
          Make Another Booking
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Little Lemon Table Booking</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="date">Choose Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <label htmlFor="time">Choose Time</label>
        <select
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
        >
          <option value="">Select Time</option>
          <option>17:00</option>
          <option>18:00</option>
          <option>19:00</option>
          <option>20:00</option>
          <option>21:00</option>
        </select>

        <label htmlFor="guests">Number of Guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
        />

        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Reserve Table</button>
      </form>
    </div>
  );
}

export default App;
