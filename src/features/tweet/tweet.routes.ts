import express from "express"

import { createTweet, deleteTweet, getAllTweets, getTweet } from "@features/tweet/tweet.controller.js"

import { handleTweetErrors } from "@features/tweet/tweet.middleware.js"
import { handleAuthErrors, requireAuth } from "@features/auth/auth.middleware.js"

const tweetRouter = express.Router()

tweetRouter.get("/:tweetId", getTweet)
tweetRouter.get("", getAllTweets)

tweetRouter.post("", requireAuth, createTweet)
tweetRouter.delete("/:tweetId", requireAuth, deleteTweet)

tweetRouter.use(handleAuthErrors, handleTweetErrors)

export default tweetRouter