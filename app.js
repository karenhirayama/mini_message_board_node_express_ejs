import express from "express"
import path from "node:path"
import { fileURLToPath } from "url"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

const assetsPath = path.join(__dirname, "public")
app.use(express.static(assetsPath))

app.use(express.urlencoded({ extended: true }))

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
]

app.get("/", (req, res) => {
  res.render("index", { messages: messages })
})

app.get("/new", (req, res) => {
  res.render("form")
})

app.post("/new", (req, res) => {
  console.log(req.body)
  const { messageText, messageAuthor } = req.body
  messages.push({ user: messageAuthor, text: messageText, added: new Date() })
  res.redirect("/")
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
