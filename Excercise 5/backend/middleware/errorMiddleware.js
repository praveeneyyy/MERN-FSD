module.exports=(e,_req,res,_next)=>{
if(e.name==="ValidationError")return res.status(400).json({success:false,message:"Validation failed",errors:Object.values(e.errors).map(v=>v.message)});
if(e.code===11000)return res.status(409).json({success:false,message:"Email already exists"});
if(e.name==="JsonWebTokenError")return res.status(401).json({success:false,message:"Invalid token"});
if(e.name==="TokenExpiredError")return res.status(401).json({success:false,message:"Token expired, please login again"});
if(e.statusCode)return res.status(e.statusCode).json({success:false,message:e.message});
console.error(e);return res.status(500).json({success:false,message:"Internal server error"});
};
