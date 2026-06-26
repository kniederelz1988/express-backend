import express from "express"

import { getUserByUsername, getUsers, getMe } from "@features/users/users.controller.js"

import { handleAuthErrors, requireAuth } from "@features/auth/auth.middleware.js"

/**
 * Router for user endpoints.
 */
const userRouter = express.Router()

userRouter.get("", getUsers)
userRouter.get("/me", requireAuth, getMe)
userRouter.get("/username/:username", getUserByUsername)

userRouter.use(handleAuthErrors)

export default userRouter