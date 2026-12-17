require("dotenv").config();
const express=require("express"),cookieParser=require("cookie-parser");
const connectDB=require("./config/db"),authRoute=require("./routes/authRoute"),requestRoute=require("./routes/requestRoute"),errorMiddleware=require("./middleware/errorMiddleware");
const app=express();app.disable("x-powered-by");
app.use(express.json({limit:"64kb"}));app.use(cookieParser());
app.get("/health",(_req,res)=>res.json({status:"OK",message:"Server is running"}));
app.use("/api/auth",authRoute);
app.use("/api/requests",requestRoute);
app.use((_req,res)=>res.status(404).json({success:false,message:"Route not found"}));
app.use(errorMiddleware);
async function startServer(){
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw Error("JWT_SECRET must contain at least 32 characters");
await connectDB();
return app.listen(process.env.PORT||5000,()=>console.log("Listening on port "+(process.env.PORT||5000)));
}
if(require.main===module)startServer().catch(e=>{console.error(e);process.exit(1);});
module.exports={app,startServer};
