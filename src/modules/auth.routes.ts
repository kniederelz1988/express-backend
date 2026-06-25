import express from "express"
import { checkAuth, login, logout, me } from "./auth.controller.js"
import handleAuthErrors from "./auth.errors.js"
import handleGlobalErrors from "./global.errors.js"

const authRouter = express.Router()

authRouter.post("/login", login)
authRouter.post("/logout", logout)
authRouter.get("/me", checkAuth, me)

authRouter.use("", handleGlobalErrors, handleAuthErrors)

export default authRouter