import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      localStorage.setItem('user', JSON.stringify({ username, password }));
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <>
      <Header />
      <div style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center", minHeight: "80vh" }}>
        <h1>Login</h1>
        <form onSubmit={handleLogin} style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            />
          </div>
          <button type="submit" style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}>
            Login
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Login;