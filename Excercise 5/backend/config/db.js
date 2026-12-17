const mongoose=require("mongoose");module.exports=async()=>{if(!process.env.MONGO_URI)throw Error("MONGO_URI missing");await mongoose.connect(process.env.MONGO_URI);};
