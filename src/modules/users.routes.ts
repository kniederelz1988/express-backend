import express from "express"
import { getUserByUsername, getUsers } from "./users.controller.js"
import handleGlobalErrors from "./global.errors.js"
import handleUserErrors from "./users.errors.js"

const userRouter = express.Router()

userRouter.get("/:username", getUserByUsername)
userRouter.get("", getUsers)

userRouter.use("", handleGlobalErrors, handleUserErrors)

export default userRouter