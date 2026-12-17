const service=require("../service/authServices");
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
const opts=()=>({httpOnly:true,sameSite:"strict",secure:process.env.NODE_ENV==="production",path:"/",maxAge:86400000});
exports.register=wrap(async(req,res)=>res.status(201).json({success:true,message:"User registered successfully",data:await service.register(req.body||{})}));
exports.login=wrap(async(req,res)=>{const result=await service.login(req.body||{});res.cookie("token",result.token,opts());res.json({success:true,message:"Login successful",data:result.user});});
exports.me=(req,res)=>res.json({success:true,data:service.safe(req.user)});
exports.logout=(req,res)=>{const {maxAge,...o}=opts();res.clearCookie("token",o);res.json({success:true,message:"Logged out successfully"});};
