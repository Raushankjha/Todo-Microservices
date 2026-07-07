import mongoose from 'mongoose';

const getConnection = async () => {
  try {
    await mongoose.connect(`${process.env.MONGOURI}/todo`);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

export default getConnection;