import express, { NextFunction, Request, Response } from 'express'
import cookieParser from 'cookie-parser'

import tweetRouter from './modules/tweet.routes.js'
import userRouter from './modules/users.routes.js'
import authRouter from './modules/auth.routes.js'
import handleGlobalErrors from './modules/global.errors.js'

const PORT = 3000
const app = express()

app.use(express.json());
app.use(cookieParser())

app.use("/auth", authRouter)
app.use("/tweets", tweetRouter)
app.use("/users", userRouter)

app.use((err: Error, _: Request, res: Response, next: NextFunction) => {
    console.error(err.name, err.message)
    res.status(500)
        .send("The server is having a problem!")
})

app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}`)
})