import express from "express"
import { getUserByUsername, getUsers } from "./users.controller.js"

const userRouter = express.Router()

userRouter.get("/:username", getUserByUsername)
userRouter.get("", getUsers)

export default userRouter