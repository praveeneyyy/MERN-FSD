const test=require("node:test"),assert=require("node:assert/strict"),http=require("supertest"),{app}=require("../index");
test("health",async()=>{const r=await http(app).get("/health");assert.equal(r.status,200);assert.equal(r.body.status,"OK");});
test("unknown route",async()=>{const r=await http(app).get("/unknown");assert.equal(r.status,404);assert.equal(r.body.message,"Route not found");});
test("request endpoints require login",async()=>{for(const path of ["/api/requests","/api/requests/my","/api/requests/123"]){assert.equal((await http(app).get(path)).status,401);}});
