import User from "../models/User.js"
import jwt from "jsonwebtoken"

const maxAge = 3*24*60*60
const makeToken = id => jwt.sign({ _id: id }, process.env.SECRET, { expiresIn: maxAge })

export const signupGet = (req, res) => res.render("signup")
export const loginGet = (req, res) => res.render("login")

export const signupPost = async (req, res) => {
  const { email, password } = req.body
  try {
    const u = await User.create({ email, password })
    const t = makeToken(u._id)
    res.cookie("jwt", t, { httpOnly: true, maxAge: maxAge*1000 })
    res.redirect("/recipes")
  } catch(err) {
    res.render("signup", { err: "Nepavyko užsiregistruoti" })
  }
}

export const loginPost = async (req, res) => {
  const { email, password } = req.body
  try {
    const u = await User.login(email, password)
    const t = makeToken(u._id)
    res.cookie("jwt", t, { httpOnly: true, maxAge: maxAge*1000 })
    res.redirect("/recipes")
  } catch(err) {
    res.render("login", { err: "Neteisingi duomenys" })
  }
}

export const logoutGet = (req, res) => {
  res.cookie("jwt", "", { maxAge: 1 })
  res.redirect("/login")
}
