import express from "express"
import * as c from "../controllers/authController.js"

const r = express.Router()

r.get("/signup", c.signupGet)
r.post("/signup", c.signupPost)
r.get("/login", c.loginGet)
r.post("/login", c.loginPost)
r.get("/logout", c.logoutGet)

export default r
