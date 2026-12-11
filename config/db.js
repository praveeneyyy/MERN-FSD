const mongoose = require('mongoose');
async function connectDB(uri) {
    if (!uri) {
        throw new Error('MONGODB_URI is not defined in evironment variables.');
    }
    await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB connected:${mongoose.connection.name}`);
}
module.exports = connectDB;