import React from 'react';
import { motion } from 'framer-motion';

export default function Login() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="bg-white p-8 rounded-xl shadow-md max-w-sm mx-auto mt-20"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Intern Login</h2>
      <input className="w-full p-2 mb-4 border rounded" placeholder="Enter your name" />
      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded">Login</button>
    </motion.div>
  );
}