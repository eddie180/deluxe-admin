import React from 'react';

const accountCardStyle = {
  background: '#f7f7fa',
  borderRadius: '14px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  padding: '24px',
  margin: '18px auto',
  maxWidth: '340px',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const inputStyle = {
  padding: '8px 12px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  margin: '8px 0',
  width: '80%',
  fontSize: '1rem',
};

const labelStyle = {
  fontWeight: '500',
  marginBottom: '4px',
  color: '#232526',
  display: 'block',
};

const AccountsPanel = ({ accounts, setAccounts }) => {
  const handleChange = (index, field, value) => {
    const updated = [...accounts];
    updated[index][field] = value;
    setAccounts(updated);
  };

  return (
    <div>
      <h2 style={{ fontWeight: 700, color: '#dd2476', marginBottom: 24 }}>Google Accounts Logged In</h2>
      {accounts.length === 0 && <p>No Google accounts have logged in yet.</p>}
      {accounts.map((account, idx) => (
        <div key={account.email} style={accountCardStyle}>
          <img
            src={account.picture}
            alt="profile"
            width={72}
            height={72}
            style={{ borderRadius: '50%', marginBottom: 12, border: '2px solid #dd2476' }}
          />
          <div style={{ width: '100%' }}>
            <label style={labelStyle}>Name:</label>
            <input
              type="text"
              value={account.name}
              style={inputStyle}
              onChange={e => handleChange(idx, 'name', e.target.value)}
            />
          </div>
          <div style={{ width: '100%' }}>
            <label style={labelStyle}>Profile Picture URL:</label>
            <input
              type="text"
              value={account.picture}
              style={inputStyle}
              onChange={e => handleChange(idx, 'picture', e.target.value)}
            />
          </div>
          <div style={{ marginTop: 10, color: '#414345', fontSize: '0.95rem' }}>
            <strong>Email:</strong> {account.email}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccountsPanel;