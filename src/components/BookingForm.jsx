import React, { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: 1,
    notes: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const today = new Date().toISOString().split("T")[0];

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Full name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email address";
    if (!formData.date) newErrors.date = "Date is required";
    else if (formData.date < today) newErrors.date = "Date cannot be in the past";
    if (!formData.time) newErrors.time = "Time is required";
    if (!formData.guests || formData.guests < 1) newErrors.guests = "At least 1 guest";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      console.log("Booking submitted:", formData);
      setErrors({});
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        date: "",
        time: "",
        guests: 1,
        notes: ""
      });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "0 auto" }}>
      <h2>Reserve a Table</h2>

      <label>Full Name</label>
      <input name="name" value={formData.name} onChange={handleChange} />
      {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}

      <label>Email</label>
      <input name="email" value={formData.email} onChange={handleChange} />
      {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}

      <label>Date</label>
      <input type="date" name="date" value={formData.date} onChange={handleChange} min={today} />
      {errors.date && <div style={{ color: "red" }}>{errors.date}</div>}

      <label>Time</label>
      <input type="time" name="time" value={formData.time} onChange={handleChange} />
      {errors.time && <div style={{ color: "red" }}>{errors.time}</div>}

      <label>Guests</label>
      <input type="number" name="guests" value={formData.guests} onChange={handleChange} min="1" />
      {errors.guests && <div style={{ color: "red" }}>{errors.guests}</div>}

      <label>Special Requests</label>
      <textarea name="notes" value={formData.notes} onChange={handleChange} />

      <button type="submit" style={{ marginTop: 10 }}>Reserve</button>

      {submitted && <div style={{ color: "green", marginTop: 10 }}>Reservation received!</div>}
    </form>
  );
}
