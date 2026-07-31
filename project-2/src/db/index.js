import mongoose from "mongoose";
import { DB_NAME } from "../constants";

const connectDB = async () =>{
    try{
      const connection = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
      console.log(`Connected to MongoDB successfully1 ${connectionInstance.connection.host}:${connectionInstance.connection.port}`);
    }catch(err){
        console.error("Error connecting to MongoDB:", err);
        process.exit(1); // Exit the process with an error code
    }
}

export default connectDB;