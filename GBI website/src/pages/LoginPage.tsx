import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Contact from '@/components/Contact';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    try {
      const response = await fetch('/admin/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        // Redirect to the admin dashboard on successful login
        navigate('/admin');
      } else {
        setError(data.message || 'Invalid username or password.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <section className="flex-grow flex items-center justify-center py-24">
        <div className="container mx-auto px-4">
          <form onSubmit={handleLogin} className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-black text-center mb-6">Admin Login</h1>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-md"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-md"
              />
            </div>
            {error && <p className="text-red-500 text-center mt-4">{error}</p>}
            <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-2 px-4 rounded-md mt-6 hover:bg-primary/90">
              Login
            </button>
          </form>
        </div>
      </section>
      <Contact />
    </main>
  );
};

export default LoginPage;