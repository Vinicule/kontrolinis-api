import express from "express"
import mongoose from "mongoose"
import cookieParser from "cookie-parser"
import authRoutes from "./routes/authRoutes.js"
import recipeRoutes from "./routes/recipeRoutes.js"
import 'dotenv/config' 

const app = express()
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

const dbURI = 'mongodb+srv://vcs:Test1234@vcs.fpqdkcz.mongodb.net/restapi';
mongoose.connect(dbURI)
.then(() => app.listen(3000, () => console.log("ok 3000")))
.catch(e => console.log(e))

app.use(authRoutes)
app.use(recipeRoutes)