import React, { useState } from 'react';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="theme-toggle" style={{
      backgroundColor: isDark ? '#1a1a1a' : 'white',
      color: isDark ? 'white' : 'black',
      padding: '40px 20px',
      borderRadius: '12px'
    }}>
      <h1 style={{textShadow: 'none'}}>{isDark ? 'Dark Mode ON 🌙' : 'Light Mode ON ☀️'}</h1>
      <button onClick={toggleTheme}>
        {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      </button>
    </div>
  );
}

export default ThemeToggle;