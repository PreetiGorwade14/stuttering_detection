import React, { useState } from 'react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Here you would typically send username and password to your backend
    console.log('Logging in with:', { username, password });
    alert('Login functionality not implemented yet!');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.lockIcon}>🔒</span>
          <span style={styles.micIcon}>🎙️</span> {/* Using a mic icon for your project theme */}
          <h2 style={styles.title}>STUTTER AI</h2>
        </div>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="text"
            placeholder="Username or Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            LOG IN
          </button>
        </form>
        <div style={styles.footer}>
          <a href="#" style={styles.link}>Forgot Password?</a>
          <span style={styles.separator}>|</span>
          <a href="#" style={styles.link}>Don't have an account? Sign Up</a>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#1a1a2e', // Dark background similar to the image
    fontFamily: 'Arial, sans-serif',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")', // Subtle pattern
    backgroundSize: '40px 40px',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.05)', // Semi-transparent white for the card
    backdropFilter: 'blur(10px)', // Frosted glass effect
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    padding: '40px',
    width: '350px',
    textAlign: 'center',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
  },
  header: {
    marginBottom: '30px',
    color: '#e0e0e0',
  },
  lockIcon: {
    fontSize: '2em',
    display: 'block',
    marginBottom: '10px',
  },
  micIcon: {
    fontSize: '2em',
    display: 'block',
    marginBottom: '10px',
    color: '#4CAF50', // Example color
  },
  title: {
    margin: '0',
    fontSize: '1.8em',
    fontWeight: 'normal',
    letterSpacing: '2px',
    color: '#fff',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginBottom: '20px',
  },
  input: {
    padding: '15px 20px',
    border: 'none',
    borderRadius: '10px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontSize: '1em',
    outline: 'none',
    '::placeholder': { // Note: This pseudo-element needs to be handled differently in actual CSS or styled-components
      color: '#aaa',
    },
  },
  button: {
    padding: '15px',
    border: 'none',
    borderRadius: '10px',
    background: 'linear-gradient(to right, #4CAF50, #8BC34A)', // Green gradient
    color: '#fff',
    fontSize: '1.1em',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.3s ease',
    ':hover': { // Note: This pseudo-class needs to be handled differently in actual CSS or styled-components
      background: 'linear-gradient(to right, #8BC34A, #4CAF50)',
    },
  },
  footer: {
    marginTop: '20px',
    fontSize: '0.9em',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    margin: '0 5px',
    transition: 'color 0.3s ease',
    ':hover': {
      color: '#4CAF50', // Green on hover
    },
  },
  separator: {
    color: '#ccc',
  }
};

export default LoginPage;