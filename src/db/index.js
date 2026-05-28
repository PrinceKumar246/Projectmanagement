import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
       await mongoose.connect(process.env.MONGO_URI);
        console.log("MangoDB connected sucessfully")
        
    } catch (error) {
        console.error("MangoDB Connection error", error);
        process.exit(1);
        
    }
};

export default connectDB;



