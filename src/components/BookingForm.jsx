import { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({
    purpose: "",
    date: "",
    time: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.purpose || !form.date || !form.time) return;

    setStatus("Processing...");

    setTimeout(() => {
      setStatus("Booking Successful ✅");
      setForm({ purpose: "", date: "", time: "" });
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="purpose"
        placeholder="Purpose (Meeting / Seminar)"
        value={form.purpose}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />

      <input
        type="time"
        name="time"
        value={form.time}
        onChange={handleChange}
        required
      />

      <button type="submit">Confirm Booking</button>

      {status && <p className="status">{status}</p>}
    </form>
  );
}

export default BookingForm;