import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

  

const DBCon = async () => {
  const uri = process.env.MONGDB_URL;

  if (!uri || (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://'))) {
    console.error('❌ Invalid or missing MongoDB URI:', uri);
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ Error connecting to MongoDB:', err);
  }
};

export default DBCon;
