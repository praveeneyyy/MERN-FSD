const mongoose=require("mongoose"),Request=require("../model/requestSchema"),{fail}=require("./authServices");
const fields=["loanType","amount","tenureMonths","purpose"];
const ownerMessage="Access denied: only the owner can edit, submit, cancel or discard this request";
function validId(id){if(!mongoose.isValidObjectId(id))throw fail(400,"Invalid request id");}
async function visible(id,actor,ownerAction=false){
validId(id);
const doc=await Request.findOne({_id:id,isDeleted:false});
if(!doc||(actor.role==="ADMIN"&&doc.status==="DRAFT"))throw fail(404,"Request not found");
if(String(doc.user)!==String(actor._id)){
if(ownerAction)throw fail(403,ownerMessage);
if(actor.role!=="ADMIN")throw fail(403,"Access denied: you can only access your own requests");
}
return doc;
}
const populate=query=>query.populate("user","name email role").populate("reviewedBy","name email");
async function create(body,id){return Request.create({user:id,loanType:body?.loanType,amount:body?.amount,tenureMonths:body?.tenureMonths,purpose:body?.purpose});}
async function mine(id){return Request.find({user:id,isDeleted:false}).sort({createdAt:-1});}
async function all(){return populate(Request.find({isDeleted:false,status:{$ne:"DRAFT"}}).sort({createdAt:-1}));}
async function one(id,actor){const doc=await visible(id,actor);return populate(Request.findById(doc._id));}
async function edit(id,body,actor){
const doc=await visible(id,actor,true);
if(doc.status!=="DRAFT")throw fail(409,"Only DRAFT requests can be edited");
const keys=Object.keys(body||{});
if(!keys.length)throw fail(400,"No fields provided to update");
if(keys.some(k=>!fields.includes(k)))throw fail(400,"Only loanType, amount, tenureMonths and purpose can be edited");
const updated=await Request.findOneAndUpdate({_id:id,user:actor._id,status:"DRAFT",isDeleted:false},{$set:Object.fromEntries(keys.map(k=>[k,body[k]]))},{new:true,runValidators:true});
if(!updated)throw fail(409,"Only DRAFT requests can be edited");
return updated;
}
async function change(id,actor,from,to,verb,extra={}){
const doc=await visible(id,actor,true);
if(doc.status!==from)throw fail(409,"Only "+from+" requests can be "+verb);
const updated=await Request.findOneAndUpdate({_id:id,user:actor._id,status:from,isDeleted:false},{$set:{status:to,...extra}},{new:true,runValidators:true});
if(!updated)throw fail(409,"Only "+from+" requests can be "+verb);
return updated;
}
async function submit(id,actor){return change(id,actor,"DRAFT","PENDING","submitted",{submittedAt:new Date()});}
async function cancel(id,actor){return change(id,actor,"PENDING","CANCELLED","cancelled");}
async function discard(id,actor){
const doc=await visible(id,actor,true);
if(doc.status!=="DRAFT")throw fail(409,"Only DRAFT requests can be discarded");
const updated=await Request.findOneAndUpdate({_id:id,user:actor._id,status:"DRAFT",isDeleted:false},{$set:{isDeleted:true,deletedAt:new Date()}},{new:true});
if(!updated)throw fail(409,"Only DRAFT requests can be discarded");
return updated;
}
async function decide(id,body,actor){
validId(id);
const doc=await Request.findOne({_id:id,isDeleted:false});
if(!doc||doc.status==="DRAFT")throw fail(404,"Request not found");
if(doc.status!=="PENDING")throw fail(409,"Only PENDING requests can be approved or rejected");
if(!["APPROVED","REJECTED"].includes(body?.status))throw fail(400,"Status must be APPROVED or REJECTED");
const remarks=body.remarks===undefined?"":body.remarks;
if(body.status==="REJECTED"&&(!remarks||!String(remarks).trim()))throw fail(400,"Remarks are required when rejecting a request");
if(typeof remarks!=="string"||remarks.length>300)throw fail(400,"Validation failed");
const updated=await Request.findOneAndUpdate({_id:id,status:"PENDING",isDeleted:false},{$set:{status:body.status,reviewedAt:new Date(),reviewedBy:actor._id,remarks}},{new:true,runValidators:true});
if(!updated)throw fail(409,"Only PENDING requests can be approved or rejected");
return populate(Request.findById(id));
}
module.exports={create,mine,all,one,edit,submit,cancel,discard,decide};
