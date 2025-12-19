import mongoose from 'mongoose';
import dotenv from 'dotenv'

dotenv.config();

try {
    mongoose.connect(process.env.DB_URL);
    console.log("Database connected successfully")
} catch(e) {
    console.error("Database connection failed",e.message);
}


