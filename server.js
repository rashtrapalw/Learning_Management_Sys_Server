require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const connectDB = require('./config/db');

//added for adminRoutes for new feature 
const adminRoutes = require('./routes/adminRoutes');

connectDB(process.env.MONGO_URI);
app.use(cors());
app.use(express.json());

// seed admin (run once)
const bcrypt = require('bcrypt');
const Admin = require('./models/Admin');
(async () => {
  const exists = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (!exists) {
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.create({ email: process.env.ADMIN_EMAIL, passwordHash: hash });
    console.log('Admin seeded');
  }
})();



app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});


app.use('/api/auth', require('./routes/auth'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api', require('./routes/days'));   // days routes use /:subjectId/days etc
app.use('/api', require('./routes/links'));  // links routes


app.use("/api/ai", require("./routes/ai"));


// Use admin routes
app.use("/api/admin", adminRoutes);


// ⭐ Add User & Video routes here
app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/video', require('./routes/videoRoutes'));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

