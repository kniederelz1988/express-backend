import express from 'express'
import cookieParser from 'cookie-parser'

import tweetRouter from './tweet.routes.js'
import userRouter from './users.routes.js'

const PORT = 3000
const app = express()

app.use(express.json());
app.use(cookieParser())

app.use("/tweets", tweetRouter)
app.use("/users", userRouter)

app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}`)
})