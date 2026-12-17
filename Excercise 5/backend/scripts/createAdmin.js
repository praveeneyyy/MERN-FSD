require("dotenv").config();
const mongoose=require("mongoose"),User=require("../model/userSchema");
async function main(){
const names=["MONGO_URI","ADMIN_NAME","ADMIN_EMAIL","ADMIN_PASSWORD","ADMIN_AGE"];
const missing=names.filter(k=>!process.env[k]);
if(missing.length)throw Error("Missing "+missing.join(", "));
await mongoose.connect(process.env.MONGO_URI);
if(await User.exists({role:"ADMIN"})){console.log("ADMIN already exists; nothing changed.");return;}
const user=await User.create({name:process.env.ADMIN_NAME,email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD,age:Number(process.env.ADMIN_AGE),role:"ADMIN"});
console.log("Created ADMIN "+user.email+". Remove ADMIN_PASSWORD from .env.");
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await mongoose.disconnect();});
