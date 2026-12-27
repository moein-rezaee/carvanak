import {test} from "node:test"
import assert from "node:assert/strict"
import {uploadRetry} from "./uploadRetry.js"
test("interrupted upload retries only transient errors and stops at three",async()=>{
 let attempts=0
 await assert.rejects(uploadRetry(async()=>{attempts++;throw new TypeError("disconnected")}))
 assert.equal(attempts,3)
 attempts=0
 await assert.rejects(uploadRetry(async()=>{attempts++;throw Object.assign(new Error(),{status:403})}))
 assert.equal(attempts,1)
})
