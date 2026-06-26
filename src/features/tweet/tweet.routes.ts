import express from "express"

import { createTweet, deleteTweet, getAllTweets, getTweet } from "@features/tweet/tweet.controller.js"

import { handleAuthErrors, requireAuth } from "@features/auth/auth.middleware.js"

/**
 * Router for tweet endpoints.
 */
const tweetRouter = express.Router()

tweetRouter.get("/:tweetId", getTweet)
tweetRouter.get("", getAllTweets)

tweetRouter.post("", requireAuth, createTweet)
tweetRouter.delete("/:tweetId", requireAuth, deleteTweet)

tweetRouter.use(handleAuthErrors)

export default tweetRouter