import Recipe from "../models/Recipe.js"

export const index = async (req, res) => {
  const r = await Recipe.find({ owner: req.user._id }).sort({ createdAt: -1 })
  res.render("recipes", { recipes: r })
}

export const newGet = (req, res) => res.render("recipe-new")

export const createPost = async (req, res) => {
  const { title, ingredients, instructions } = req.body
  const ingr = (ingredients||"").split(",").map(s=>s.trim()).filter(Boolean)
  await Recipe.create({ title, ingredients: ingr, instructions, owner: req.user._id })
  res.redirect("/recipes")
}

export const editGet = async (req, res) => {
  const r = await Recipe.findOne({ _id: req.params.id, owner: req.user._id })
  if(!r) return res.redirect("/recipes")
  res.render("recipe-edit", { recipe: r })
}

export const updatePost = async (req, res) => {
  const { title, ingredients, instructions } = req.body
  const ingr = (ingredients||"").split(",").map(s=>s.trim()).filter(Boolean)
  await Recipe.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    { title, ingredients: ingr, instructions }
  )
  res.redirect("/recipes")
}

export const remove = async (req, res) => {
  await Recipe.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
  res.redirect("/recipes")
}
