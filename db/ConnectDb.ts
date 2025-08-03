import mongoose from "mongoose";
export const connectdb = async()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGO_URL!)
        if(connect){
            console.log("mongoose connect healthly")
        }

    }catch{
        console.log("bad connect with mongoose")

    }
}

