import express from "express"
import { checkAuth, login, logout, me } from "./auth.controller.js"

const authRouter = express.Router()

authRouter.post("/login", login)
authRouter.post("/logout", logout)
authRouter.get("/me", checkAuth, me)

export default authRouter