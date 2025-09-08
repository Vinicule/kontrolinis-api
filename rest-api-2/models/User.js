import mongoose from "mongoose"
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 }
})

userSchema.pre("save", async function(next) {
  if(this.isModified("password")) {
    const salt = await bcrypt.genSalt()
    this.password = await bcrypt.hash(this.password, salt)
  }
  next()
})

userSchema.statics.login = async function(email, password) {
  const u = await this.findOne({ email })
  if(!u) throw Error("bad email")
  const ok = await bcrypt.compare(password, u.password)
  if(!ok) throw Error("bad pass")
  return u
}

export default mongoose.model("User", userSchema)

