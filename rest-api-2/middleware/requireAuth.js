import jwt from "jsonwebtoken"
import User from "../models/User.js"

const requireAuth = async (req, res, next) => {
  const t = req.cookies.jwt
  if(!t) return res.redirect("/login")
  try {
    const { _id } = jwt.verify(t, process.env.SECRET)
    req.user = await User.findById(_id).select("_id email")
    if(!req.user) return res.redirect("/login")
    next()
  } catch(e) {
    res.redirect("/login")
  }
}

export default requireAuth
