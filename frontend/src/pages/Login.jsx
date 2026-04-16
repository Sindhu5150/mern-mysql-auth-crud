import { useState } from 'react';
import axios from '../api/axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
  try {
    const res = await axios.post('/auth/login', {
      email,
      password,
    });

    // SAVE TOKEN
    localStorage.setItem('token', res.data.token);

    // OPTIONAL CLEANUP
    localStorage.removeItem('user');

    // GO TO DASHBOARD
    window.location.href = '/dashboard';

  } catch (err) {
    console.log(err.response || err.message);
    alert('Login failed');
  }
};

  return (
    <div className="flex items-center justify-center h-screen bg-[#003049]">
      <div className="bg-[#F2EAE0] p-8 rounded shadow-lg w-80">

        <h2 className="text-2xl font-bold mb-5 text-center">
          Login
        </h2>

        <input
          className="w-full p-2 border rounded mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded mb-4"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-[#547792] text-white p-2 rounded hover:scale-105 transition"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;