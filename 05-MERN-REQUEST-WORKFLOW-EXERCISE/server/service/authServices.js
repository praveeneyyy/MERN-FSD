const User=require("../model/userSchema");
const token=require("../utils/generateToken");
const fail=(code,message)=>Object.assign(Error(message),{statusCode:code});
const safe=user=>({_id:user._id,name:user.name,email:user.email,age:user.age,role:user.role});
async function register(body){const u=await User.create({name:body.name,email:body.email,password:body.password,age:body.age,role:"USER"});return safe(u);}
async function login(body){
if(!body.email||!body.password)throw fail(400,"Email and password are required");
const u=await User.findOne({email:String(body.email).trim().toLowerCase()}).select("+password");
if(!u)throw fail(404,"User not found with this email");
if(!await u.comparePassword(body.password))throw fail(401,"Incorrect password");
return {token:token(String(u._id)),user:safe(u)};
}
module.exports={fail,safe,register,login};
