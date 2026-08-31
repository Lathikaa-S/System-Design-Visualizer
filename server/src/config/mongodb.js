import mongoose from 'mongoose';

export async function connectMongoDB(uri) {
  try {
    await mongoose.connect(uri);
    console.info('MongoDB connected.');
  } catch (error) {
    throw new Error(`MongoDB connection failed: ${error.message}`, { cause: error });
  }
}
