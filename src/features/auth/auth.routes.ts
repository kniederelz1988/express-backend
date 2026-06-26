import express from "express"

import { login, logout } from "@features/auth/auth.controller.js"

import { handleAuthErrors, requireAuth } from "./auth.middleware.js"

const authRouter = express.Router()

authRouter.post("/login", login)
authRouter.post("/logout", requireAuth, logout)

authRouter.use(handleAuthErrors)

export default authRouter