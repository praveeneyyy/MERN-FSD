const jwt=require("jsonwebtoken"),User=require("../model/userSchema");
const protect=async(req,res,next)=>{
try{
if(!req.cookies?.token)return res.status(401).json({success:false,message:"Not authorized, please login"});
const payload=jwt.verify(req.cookies.token,process.env.JWT_SECRET);
req.user=await User.findById(payload.id);
if(!req.user)return res.status(401).json({success:false,message:"User no longer exists"});
next();
}catch(e){next(e);}
};
const authorizeRoles=(...roles)=>(req,res,next)=>{
if(!roles.includes(req.user.role))return res.status(403).json({success:false,message:"Access denied: "+roles.join(" or ")+" role required"});
next();
};
module.exports={protect,authorizeRoles};
