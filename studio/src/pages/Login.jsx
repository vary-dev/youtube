import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yt-black">
      <div className="bg-yt-dark p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Sign In</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
            required
          />
          <button
            type="submit"
            className="w-full bg-yt-red hover:bg-red-700 text-white font-bold py-2 rounded transition"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-yt-light mt-4">
          Don't have an account? <Link to="/register" className="text-yt-red hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;