import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await axios.post('http://localhost:8080/api/auth/register', formData);
      setSuccess('Registration successful!');
      setFormData({ name: '', email: '', password: '' });
    } catch (err: any) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#415A77] px-4">
      <div className="bg-[#1B263B] border border-[#415A77] shadow-2xl rounded-2xl w-full max-w-md p-8 space-y-6 text-[#E0E1DD]">
        <h2 className="text-3xl font-bold text-center text-[#B3AF8F]">Create an Account</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm">Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#415A77] text-white outline-none focus:ring-2 focus:ring-[#B3AF8F]"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#415A77] text-white outline-none focus:ring-2 focus:ring-[#B3AF8F]"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#415A77] text-white outline-none focus:ring-2 focus:ring-[#B3AF8F]"
              required
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          {success && <p className="text-green-400 text-sm">{success}</p>}

          <button
            type="submit"
            className="w-full bg-[#B3AF8F] text-[#0D1B2A] font-bold py-3 rounded-lg hover:bg-[#a6a17b] transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
