import express from "express"
import { createTweet, deleteTweet, getAllTweets, getTweet } from "./tweet.controller.js"
import { checkAuth } from "./auth.controller.js"

const tweetRouter = express.Router()

tweetRouter.get("/:tweetId", getTweet)
tweetRouter.get("", getAllTweets)

tweetRouter.post("", checkAuth, createTweet)
tweetRouter.delete("/:tweetId", checkAuth, deleteTweet)

export default tweetRouter