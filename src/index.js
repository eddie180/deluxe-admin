import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import AccountsPanel from './AccountsPanel';
import EmailPanel from './EmailPanel'; // Add this import

// Google Fonts
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

// Helper to decode JWT
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

const GOOGLE_CLIENT_ID = '791824411802-7rsmbj6sk8kkhf7erpe5q20svq305hpo.apps.googleusercontent.com';

const sidebarStyle = {
  width: '220px',
  background: 'linear-gradient(180deg, #232526 0%, #414345 100%)',
  color: '#fff',
  display: 'flex',
  flexDirection: 'column',
  padding: '30px 0',
  boxShadow: '2px 0 12px rgba(0,0,0,0.08)',
  fontFamily: 'Roboto, sans-serif',
};

const sidebarButtonStyle = active => ({
  background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
  color: '#fff',
  border: 'none',
  padding: '18px 32px',
  textAlign: 'left',
  fontSize: '1.1rem',
  fontWeight: active ? '700' : '400',
  cursor: 'pointer',
  transition: 'background 0.2s',
  outline: 'none',
});

const logoutButtonStyle = {
  background: 'linear-gradient(90deg, #ff512f 0%, #dd2476 100%)',
  color: '#fff',
  border: 'none',
  padding: '18px 32px',
  textAlign: 'left',
  fontSize: '1.1rem',
  fontWeight: '700',
  cursor: 'pointer',
  marginTop: 'auto',
  borderRadius: '0 24px 24px 0',
  boxShadow: '0 2px 8px rgba(221,36,118,0.15)',
};

const mainContentStyle = {
  flex: 1,
  padding: '48px',
  background: 'linear-gradient(135deg, #f8fafc 0%, #e9ecef 100%)',
  minHeight: '100vh',
  fontFamily: 'Roboto, sans-serif',
};

const cardStyle = {
  background: '#fff',
  borderRadius: '18px',
  boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
  padding: '40px',
  maxWidth: '420px',
  margin: '60px auto',
  textAlign: 'center',
};

const headingStyle = {
  fontSize: '2.5rem',
  fontWeight: '700',
  marginBottom: '18px',
  letterSpacing: '1px',
  color: '#232526',
  fontFamily: 'Roboto, sans-serif',
};

const subheadingStyle = {
  fontSize: '1.2rem',
  color: '#414345',
  marginBottom: '32px',
  fontWeight: '400',
};

const topBarStyle = {
  width: '100%',
  background: 'linear-gradient(90deg, #232526 0%, #dd2476 100%)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 32px',
  height: '64px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  fontFamily: 'Roboto, sans-serif',
  position: 'fixed',
  top: 0,
  left: 0,
  zIndex: 100,
};

const topBarButtonStyle = {
  background: 'transparent',
  color: '#fff',
  border: 'none',
  fontSize: '1.1rem',
  fontWeight: '500',
  cursor: 'pointer',
  marginRight: '24px',
  padding: '8px 16px',
  borderRadius: '8px',
  transition: 'background 0.2s',
};

const profileMenuStyle = {
  position: 'absolute',
  top: '64px',
  right: '32px',
  background: '#fff',
  color: '#232526',
  borderRadius: '12px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
  padding: '18px 24px',
  minWidth: '220px',
  fontFamily: 'Roboto, sans-serif',
};

const chatButtonStyle = {
  position: 'fixed',
  bottom: '32px',
  right: '32px',
  zIndex: 9999,
  background: 'linear-gradient(90deg, #232526 0%, #dd2476 100%)',
  color: '#fff',
  border: 'none',
  borderRadius: '50%',
  width: '64px',
  height: '64px',
  boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
  fontSize: '2rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const chatWindowStyle = {
  position: 'fixed',
  bottom: '110px',
  right: '32px',
  width: '340px',
  maxHeight: '420px',
  background: '#fff',
  borderRadius: '18px',
  boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
  zIndex: 9999,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  fontFamily: 'Roboto, sans-serif',
};

const chatHeaderStyle = {
  background: 'linear-gradient(90deg, #232526 0%, #dd2476 100%)',
  color: '#fff',
  padding: '16px',
  fontWeight: '700',
  fontSize: '1.1rem',
  letterSpacing: '1px',
};

const chatBodyStyle = {
  flex: 1,
  padding: '16px',
  overflowY: 'auto',
  background: '#f7f7fa',
};

const chatInputStyle = {
  border: 'none',
  borderTop: '1px solid #eee',
  padding: '12px 16px',
  fontSize: '1rem',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
};

function TopBar({ onHome, user, onLogout }) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div style={topBarStyle}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button style={topBarButtonStyle} onClick={onHome}>🏠 Home Screen</button>
      </div>
      {user && (
        <div style={{ position: 'relative' }}>
          <button
            style={{ ...topBarButtonStyle, marginRight: 0, display: 'flex', alignItems: 'center' }}
            onClick={() => setShowMenu(!showMenu)}
          >
            <img
              src={user.picture}
              alt="profile"
              width={36}
              height={36}
              style={{ borderRadius: '50%', marginRight: 10, border: '2px solid #fff' }}
            />
            {user.name}
          </button>
          {showMenu && (
            <div style={profileMenuStyle}>
              <div style={{ marginBottom: 12 }}>
                <strong>{user.name}</strong>
                <br />
                <span style={{ fontSize: '0.95rem', color: '#dd2476' }}>{user.email}</span>
              </div>
              <hr style={{ margin: '12px 0', borderColor: '#eee' }} />
              <button
                style={{
                  ...topBarButtonStyle,
                  color: '#dd2476',
                  background: '#f7f7fa',
                  width: '100%',
                  marginRight: 0,
                  marginBottom: 8,
                }}
                onClick={onLogout}
              >
                Logout
              </button>
              <button
                style={{
                  ...topBarButtonStyle,
                  color: '#232526',
                  background: '#f7f7fa',
                  width: '100%',
                  marginRight: 0,
                }}
                onClick={() => alert('Account settings coming soon!')}
              >
                Account Settings
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const ControlPanel = ({ accounts, setAccounts, onLogout, errors }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [showEmailPopup, setShowEmailPopup] = useState(false);

  const handleEmailClick = () => {
    setActiveTab('email');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <div style={{ fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: 40, letterSpacing: '2px' }}>
          <span style={{ color: '#ff512f' }}>Deluxe</span> Admin
        </div>
        <button
          style={sidebarButtonStyle(activeTab === 'home')}
          onClick={() => setActiveTab('home')}
        >
          🏠 Home
        </button>
        <button
          style={sidebarButtonStyle(activeTab === 'accounts')}
          onClick={() => setActiveTab('accounts')}
        >
          👥 Accounts
        </button>
        <button
          style={sidebarButtonStyle(activeTab === 'email')}
          onClick={handleEmailClick}
        >
          📧 Email
        </button>
        <button
          style={sidebarButtonStyle(activeTab === 'errors')}
          onClick={() => setActiveTab('errors')}
        >
          ⚠️ Errors
        </button>
        <button
          style={logoutButtonStyle}
          onClick={onLogout}
        >
          🚪 Logout
        </button>
      </div>
      {/* Main Content */}
      <div style={mainContentStyle}>
        {activeTab === 'home' && (
          <div style={cardStyle}>
            <div style={headingStyle}>Admin Control Center</div>
            <div style={subheadingStyle}>
              Welcome, <span style={{ fontWeight: 700, color: '#dd2476' }}>Super Admin</span>.<br />
              You have access to all Google accounts that logged in.
            </div>
            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Admin" width={96} style={{ marginBottom: 24 }} />
          </div>
        )}
        {activeTab === 'accounts' && (
          <div style={cardStyle}>
            <div style={headingStyle}>Accounts</div>
            <AccountsPanel accounts={accounts} setAccounts={setAccounts} />
          </div>
        )}
        {activeTab === 'email' && (
          <div style={cardStyle}>
            <div style={headingStyle}>Email</div>
            <EmailPanel accounts={accounts} />
          </div>
        )}
        {activeTab === 'errors' && (
          <div style={cardStyle}>
            <div style={headingStyle}>Errors</div>
            {errors.length === 0 ? (
              <div style={subheadingStyle}>No errors reported.</div>
            ) : (
              <ul>
                {errors.map((err, idx) => (
                  <li key={idx} style={{ color: '#c00', marginBottom: 8 }}>{err}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      {/* Popup */}
      {showEmailPopup && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '40px 32px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
            textAlign: 'center',
            minWidth: '320px'
          }}>
            <h2 style={{ marginBottom: 16, color: '#dd2476' }}>Still in Development</h2>
            <p>This feature is coming soon!</p>
            <button
              style={{
                marginTop: 24,
                padding: '10px 28px',
                background: 'linear-gradient(90deg, #232526 0%, #dd2476 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
              onClick={() => setShowEmailPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

function GeminiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'gemini', text: 'Hi! 👋 How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: 'user', text: input }]);
    const userQuery = input;
    setInput('');
    setMessages(msgs => [
      ...msgs,
      { from: 'gemini', text: 'Searching Google...' }
    ]);
    try {
      const res = await fetch('http://localhost:5001/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userQuery })
      });
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        setMessages(msgs => [
          ...msgs.slice(0, -1),
          {
            from: 'gemini',
            text: data.results.slice(0, 3).map(item =>
              `<div style="margin-bottom:8px;">
                <a href="${item.link}" target="_blank" rel="noopener noreferrer" style="color:#dd2476;text-decoration:underline;">${item.title}</a>
                <div style="font-size:0.95em;color:#555;">${item.snippet}</div>
              </div>`
            ).join('')
          }
        ]);
      } else {
        setMessages(msgs => [
          ...msgs.slice(0, -1),
          { from: 'gemini', text: 'No results found.' }
        ]);
      }
    } catch (err) {
      setMessages(msgs => [
        ...msgs.slice(0, -1),
        { from: 'gemini', text: 'Error searching Google.' }
      ]);
    }
  };

  return (
    <>
      <button style={chatButtonStyle} onClick={() => setOpen(!open)} title="Chat with Gemini">
        <span role="img" aria-label="Gemini">💬</span>
      </button>
      {open && (
        <div style={chatWindowStyle}>
          <div style={chatHeaderStyle}>Gemini Chat</div>
          <div style={chatBodyStyle}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                marginBottom: '12px',
                textAlign: msg.from === 'user' ? 'right' : 'left'
              }}>
                <span
                  style={{
                    display: 'inline-block',
                    background: msg.from === 'user' ? '#dd2476' : '#232526',
                    color: '#fff',
                    borderRadius: '12px',
                    padding: '8px 14px',
                    fontSize: '1rem',
                    maxWidth: '80%',
                    wordBreak: 'break-word'
                  }}
                  {...(msg.from === 'gemini'
                    ? { dangerouslySetInnerHTML: { __html: msg.text } }
                    : {})}
                >
                  {msg.from === 'user' ? msg.text : undefined}
                </span>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend}>
            <input
              style={chatInputStyle}
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              autoFocus
            />
          </form>
        </div>
      )}
    </>
  );
}

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [accounts, setAccounts] = useState([]);
  const [errors, setErrors] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('adminAppState');
    if (stored) {
      const state = JSON.parse(stored);
      setLoggedIn(state.loggedIn);
      setIsAdmin(state.isAdmin);
      setUserEmail(state.userEmail);
      setAccounts(state.accounts || []);
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    localStorage.setItem('adminAppState', JSON.stringify({
      loggedIn,
      isAdmin,
      userEmail,
      accounts
    }));
  }, [loggedIn, isAdmin, userEmail, accounts]);

  useEffect(() => {
    if (!loggedIn) {
      // Load Google Identity Services script
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
          scope: 'profile email'
        });
        window.google.accounts.id.renderButton(
          document.getElementById('googleSignInDiv'),
          { theme: 'filled_blue', size: 'large', shape: 'pill', logo_alignment: 'left', width: 320 }
        );
      };
    }
  }, [loggedIn]);

  const handleCredentialResponse = (response) => {
    const data = parseJwt(response.credential);
    if (data && data.email) {
      setLoggedIn(true);
      setUserEmail(data.email);
      setAccounts(prev =>
        prev.some(acc => acc.email === data.email)
          ? prev
          : [...prev, { email: data.email, name: data.name, picture: data.picture }]
      );
      if (data.email === 'eddie@official-byte.xyz') {
        setIsAdmin(true);
      }
      // Send login email
      fetch('http://localhost:5000/api/send-login-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, name: data.name })
      });
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setIsAdmin(false);
    setUserEmail('');
    setAccounts([]);
    localStorage.removeItem('adminAppState');
    window.location.reload();
  };

  // Find the current user object from accounts
  const currentUser = accounts.find(acc => acc.email === userEmail);

  // Handler for Home Screen button
  const handleHome = () => {
    setIsAdmin(false);
    setLoggedIn(false);
    setUserEmail('');
    localStorage.removeItem('adminAppState');
    window.location.reload();
  };

  if (isAdmin) {
    return <ControlPanel accounts={accounts} setAccounts={setAccounts} onLogout={handleLogout} errors={errors} />;
  }

  if (loggedIn) {
    return (
      <div style={cardStyle}>
        <div style={headingStyle}>Deluxe Admin</div>
        <div style={subheadingStyle}>
          You're logged in, please press the logout button below to logout of our Admin Control Center.
        </div>
        <img src={currentUser?.picture} alt="User" width={96} style={{ marginBottom: 24 }} />
        <button style={logoutButtonStyle} onClick={handleLogout}>🚪 Logout</button>
      </div>
    );
  }

  return (
    <div style={{ ...mainContentStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={cardStyle}>
        <div style={headingStyle}>Deluxe Admin</div>
        <div style={subheadingStyle}>Welcome! Please log in with Google.</div>
        <div id="googleSignInDiv" style={{ margin: '0 auto' }}></div>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <App />
    <GeminiChat />
  </>
);