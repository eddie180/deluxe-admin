import React, { useState } from 'react';

const EmailPanel = ({ accounts }) => {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    const res = await fetch('http://localhost:5000/api/send-admin-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, message })
    });
    if (res.ok) setStatus('Email sent!');
    else setStatus('Failed to send email.');
  };

  return (
    <div>
      <h2>Send Email to User</h2>
      <form onSubmit={handleSend}>
        <label>
          To:
          <select value={to} onChange={e => setTo(e.target.value)} required>
            <option value="">Select user</option>
            {accounts.map(acc => (
              <option key={acc.email} value={acc.email}>{acc.name} ({acc.email})</option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Subject:
          <input value={subject} onChange={e => setSubject(e.target.value)} required />
        </label>
        <br />
        <label>
          Message:
          <textarea value={message} onChange={e => setMessage(e.target.value)} required />
        </label>
        <br />
        <button type="submit">Send Email</button>
      </form>
      <div>{status}</div>
    </div>
  );
};

export default EmailPanel;