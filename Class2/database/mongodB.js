import mongoose from "mongoose";
const connectToDB = async ()=>{
        try{
            const {connection}  = await mongoose.connect('mongodb+srv://0173cs191049:EtenhUpzX23CoDg6@cluster0.q85gjwp.mongodb.net/blogdatabase')
            if(connection){
                console.log(`Connected to database: ${connection.host}`);
            }

        }//mongodb+srv://0173cs191049:<db_password>@cluster0.q85gjwp.mongodb.net/
        
        //4gRRGn6xeynMWHrs
        catch(e){
            console.log('failed to connect');

        }
    }

export default connectToDB;