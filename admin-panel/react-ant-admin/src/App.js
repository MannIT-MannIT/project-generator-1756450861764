import React, { useState } from 'react';
import Login from './Login';
import AdminDashboard from './AdminDashboard';

const SidebarLayout = ({ children }) => (
  <div style={{ display: 'flex', minHeight: '100vh' }}>
    <aside style={{ width: '220px', backgroundColor: '#333', color: 'white', padding: '1rem' }}>
      <h2>Admin Panel</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li style={{ marginBottom: '1rem' }}>Dashboard</li>
        <li style={{ marginBottom: '1rem' }}>Users</li>
        <li style={{ marginBottom: '1rem' }}>Settings</li>
      </ul>
    </aside>
    <main style={{ flex: 1, padding: '2rem' }}>{children}</main>
  </div>
);

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return loggedIn ? <SidebarLayout><AdminDashboard /></SidebarLayout> : <Login onLogin={() => setLoggedIn(true)} />;
}

export default App;
