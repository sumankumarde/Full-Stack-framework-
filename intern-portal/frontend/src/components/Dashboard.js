import React from 'react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const data = {
    name: "Suman Kumar Dey",
    referral: "sumankumar2025",
    donations: 2500
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -50 }} 
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg"
    >
      <h1 className="text-3xl font-bold mb-4">Welcome, {data.name}</h1>
      <p className="mb-2"><strong>Referral Code:</strong> {data.referral}</p>
      <p className="mb-4"><strong>Total Donations:</strong> ₹{data.donations}</p>
      <div className="border-t pt-4">
        <h2 className="text-xl font-semibold mb-2">Rewards</h2>
        <ul className="list-disc pl-5">
          <li>Free Internship Certificate</li>
          <li>Exclusive Access to Webinars</li>
          <li>Top Performer Badge</li>
        </ul>
      </div>
    </motion.div>
  );
}