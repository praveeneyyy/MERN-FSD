const LOANS=["HOME","PERSONAL","EDUCATION","VEHICLE"];
export function validateRequest(v){
const errors=[];
if(!LOANS.includes(v.loanType))errors.push("Select a valid loan type");
const amount=Number(v.amount);
if(String(v.amount).trim()===""||!Number.isFinite(amount)||amount<10000||amount>10000000)errors.push("Amount must be between 10,000 and 10,000,000");
const tenure=Number(v.tenureMonths);
if(String(v.tenureMonths).trim()===""||!Number.isInteger(tenure)||tenure<6||tenure>360)errors.push("Tenure must be a whole number between 6 and 360 months");
if(String(v.purpose||"").trim().length<10||String(v.purpose||"").trim().length>200)errors.push("Purpose must be between 10 and 200 characters");
return errors;
}
export const toBody=v=>({loanType:v.loanType,amount:Number(v.amount),tenureMonths:Number(v.tenureMonths),purpose:String(v.purpose).trim()});
export function validateDecision(status,remarks){
const errors=[];
if(!["APPROVED","REJECTED"].includes(status))errors.push("Status must be APPROVED or REJECTED");
if(status==="REJECTED"&&!String(remarks||"").trim())errors.push("Remarks are required when rejecting a request");
if(String(remarks||"").length>300)errors.push("Remarks cannot exceed 300 characters");
return errors;
}
