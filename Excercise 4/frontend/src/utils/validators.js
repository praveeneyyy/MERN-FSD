export function validateRegistration(v){
 const errors=[];
 if(!String(v.name||"").trim())errors.push("Name is required");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v.email||"")))errors.push("Please enter a valid email address");
 if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/.test(String(v.password||"")))errors.push("Password must be at least 8 characters with uppercase, lowercase and a special character");
 if(!Number.isInteger(Number(v.age))||Number(v.age)<18||String(v.age).trim()==="")errors.push("Age must be a whole number, 18 or above");
 return errors;
}
export function validateLogin(v){const e=[];if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v.email||"")))e.push("Enter a valid email");if(!v.password)e.push("Password is required");return e;}
