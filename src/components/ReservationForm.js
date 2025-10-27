// src/components/ReservationForm.js
import React, { useState } from 'react';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: 1
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation submitted: ${JSON.stringify(formData)}`);
    // Later, send to backend
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Make a Reservation</h2>
      <input name="name" placeholder="Your Name" onChange={handleChange} required />
      <input type="date" name="date" onChange={handleChange} required />
      <input type="time" name="time" onChange={handleChange} required />
      <input type="number" name="guests" min="1" onChange={handleChange} required />
      <button type="submit">Reserve</button>
    </form>
  );
};

export default ReservationForm;
