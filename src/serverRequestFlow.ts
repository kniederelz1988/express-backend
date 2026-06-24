import express from 'express'
import cookieParser from 'cookie-parser'

import tweetRouter from './modules/tweet.routes.js'
import userRouter from './modules/users.routes.js'
import authRouter from './modules/auth.routes.js'

const PORT = 3000
const app = express()

app.use(express.json());
app.use(cookieParser())

app.use("/auth", authRouter)
app.use("/tweets", tweetRouter)
app.use("/users", userRouter)

app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}`)
})