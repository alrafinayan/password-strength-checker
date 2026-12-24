const test=require("node:test");const assert=require("node:assert/strict");const {checkPassword}=require("../src/checker");
test("common passwords score zero",()=>assert.equal(checkPassword("password").score,0));
test("strong password scores four",()=>assert.equal(checkPassword("Tr7!kQ9#mZ2x").score,4));
test("feedback explains weaknesses",()=>{const r=checkPassword("abc");assert.ok(r.feedback.length>=2);});
