import mongoose from "mongoose";

const connectToDB = async () =>{
    try {
        const connectionInstace = await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        console.log(`\n MongoDb is connected !! DB HOST: ${connectionInstace.connection.host}`);
        
    } catch (error) {
        console.log("MONGODB connection FAILED" , error);
        process.exit(1)
    }
}

export default connectToDB;