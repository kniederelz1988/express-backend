import express from "express"
import { createTweet, deleteTweet, getAllTweets, getTweet } from "./tweet.controller.js"
import { checkAuth } from "./auth.controller.js"
import handleGlobalErrors from "./global.errors.js"
import handleTweetErrors from "./tweet.errors.js"
import handleAuthErrors from "./auth.errors.js"

const tweetRouter = express.Router()

tweetRouter.get("/:tweetId", getTweet)
tweetRouter.get("", getAllTweets)

tweetRouter.post("", checkAuth, createTweet)
tweetRouter.delete("/:tweetId", checkAuth, deleteTweet)

tweetRouter.use("", handleGlobalErrors, handleAuthErrors, handleTweetErrors)

export default tweetRouter