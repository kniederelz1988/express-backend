import express, { NextFunction, Request, Response } from 'express'
import cookieParser from 'cookie-parser'

import tweetRouter from '@features/tweet/tweet.routes.js'
import userRouter from '@features/users/users.routes.js'
import authRouter from '@features/auth/auth.routes.js'

import handleGlobalErrors from '@features/global.middleware.js'

const PORT = 3000
const app = express()

app.use(express.json());
app.use(cookieParser())

app.use("/auth", authRouter)
app.use("/tweets", tweetRouter)
app.use("/users", userRouter)

app.use(handleGlobalErrors)
app.use((err: Error, _: Request, res: Response, next: NextFunction) => {
    console.error(err.name, err.message)
    res.status(500)
        .send("The server is having a problem!")
})

app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}`)
})