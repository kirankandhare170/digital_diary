const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
    console.log(`"mongo connect" ${process.env.MONGO_URI}`)
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
