import React, { useState } from 'react';
import db from '../db/database';

function LoanForm() {
  const [form, setForm] = useState({ borrowerName: '', amount: '', purpose: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Save locally
    await db.loans.add({
      borrowerName: form.borrowerName,
      amount: form.amount,
      purpose: form.purpose,
      status: 'pending',
      synced: false
    });

    alert('Loan request saved locally!');
    setForm({ borrowerName: '', amount: '', purpose: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Loan Request</h2>
      <input name="borrowerName" placeholder="Your Name" value={form.borrowerName} onChange={handleChange} required />
      <input name="amount" placeholder="Loan Amount" value={form.amount} onChange={handleChange} required />
      <textarea name="purpose" placeholder="Purpose" value={form.purpose} onChange={handleChange}></textarea>
      <button type="submit">Save Loan Request</button>
    </form>
  );
}

export default LoanForm;
