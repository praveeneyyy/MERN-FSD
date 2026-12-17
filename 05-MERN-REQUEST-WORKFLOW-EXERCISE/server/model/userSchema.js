const mongoose=require("mongoose"),bcrypt=require("bcryptjs");
const schema=new mongoose.Schema({
name:{type:String,required:true,trim:true,minlength:1},
email:{type:String,required:true,unique:true,lowercase:true,trim:true,match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/},
password:{type:String,required:true,select:false,validate:{validator:function(v){return !this.isModified("password")||/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/.test(v)},message:"Password must be at least 8 characters with uppercase, lowercase and a special character"}},
age:{type:Number,required:true,min:18},
role:{type:String,enum:["USER","ADMIN"],default:"USER"}
},{timestamps:true});
schema.pre("save",async function(){if(this.isModified("password"))this.password=await bcrypt.hash(this.password,12);});
schema.methods.comparePassword=function(v){return bcrypt.compare(v,this.password);};
module.exports=mongoose.model("User",schema);
