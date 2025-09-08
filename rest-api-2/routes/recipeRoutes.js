import express from "express"
import * as c from "../controllers/recipeCOntroller.js"
import requireAuth from "../middleware/requireAuth.js"

const r = express.Router()

r.get("/recipes", requireAuth, c.index)
r.get("/recipes/new", requireAuth, c.newGet)
r.post("/recipes", requireAuth, c.createPost)
r.get("/recipes/edit/:id", requireAuth, c.editGet)
r.post("/recipes/edit/:id", requireAuth, c.updatePost)
r.post("/recipes/delete/:id", requireAuth, c.remove)

export default r
