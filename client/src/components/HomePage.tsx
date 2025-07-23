import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#415A77] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 blur-xl opacity-30 bg-gradient-to-tr from-[#B3AF8F] to-transparent z-0" />

      <div className="relative z-10 bg-[#1B263B] text-[#E0E1DD] rounded-2xl shadow-2xl p-10 w-full max-w-md text-center space-y-6 border border-[#415A77]">
        <h1 className="text-4xl font-extrabold text-[#B3AF8F]">Welcome</h1>
        <p className="text-lg text-[#E0E1DD]">Your secure authentication journey starts here.</p>

        <div className="flex justify-center gap-4 pt-4">
          <Link
            to="/login"
            className="px-6 py-2 rounded-xl bg-[#415A77] text-white hover:bg-[#324966] transition duration-300 shadow"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-2 rounded-xl bg-[#B3AF8F] text-[#0D1B2A] hover:bg-[#a6a17b] transition duration-300 shadow"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
