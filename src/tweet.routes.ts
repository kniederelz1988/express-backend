import express from "express"
import { createTweet, deleteTweet, getAllTweets, getTweet } from "./tweet.controller.js"

const tweetRouter = express.Router()

tweetRouter.get("/:tweetId", getTweet)
tweetRouter.get("", getAllTweets)

tweetRouter.post("", createTweet)
tweetRouter.delete("/:tweetId", deleteTweet)

export default tweetRouter