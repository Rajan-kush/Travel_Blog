import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`
    );
    console.log(
      `Mongo DB connected || DB Host : ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.log("Mongo DB connection failed! ", error);
  }
};

export default connectDB;
