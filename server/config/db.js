const mongoose = require('mongoose');

module.exports = async function connectDB(mongoUri) {
  if (!mongoUri) throw new Error('mongoUri is required');
  return mongoose.connect(mongoUri);
};

