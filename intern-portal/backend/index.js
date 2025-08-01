const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get('/api/intern', (req, res) => {
  res.json({
    name: "Suman Kumar Dey",
    referral: "sumankumar2025",
    donations: 2500
  });
});

app.get('/api/leaderboard', (req, res) => {
  res.json([
    { name: "Aman", donations: 3000 },
    { name: "Suman Kumar Dey", donations: 2500 },
    { name: "Priya", donations: 2000 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});