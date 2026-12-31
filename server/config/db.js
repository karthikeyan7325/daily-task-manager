import mongoose from 'mongoose';

async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Add it to your server/.env file.');
  }

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB.');
  } catch {
    throw new Error(
      'Could not connect to MongoDB. Check MONGODB_URI and make sure MongoDB is available.',
    );
  }
}

export default connectDB;
