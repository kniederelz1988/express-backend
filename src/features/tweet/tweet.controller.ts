import { Request, Response, NextFunction } from "express"

import tweetService from "@features/tweet/tweet.service.js"
import { AuthenticatedRequest } from "@features/auth/types/AuthTypes.js"

/**
 * Return a single tweet by id.
 */
export async function getTweet(req: Request, res: Response, next: NextFunction) {
    const { tweetId } = req.params

    const id = Number(tweetId)
    if (!Number.isInteger(id) || id < 0) {
        return res.status(400).json({ message: "Tweet id is not valid" })
    }  
    
    const tweet = await tweetService.getTweetById(id)
    if (!tweet) {
        return res.status(404).json({ message: "Tweet not found" })
    }

    res.json({ tweets: tweet })
}
/**
 * Return all tweets.
 */
export async function getAllTweets(_req: Request, res: Response, next: NextFunction) {
    const tweets = await tweetService.getTweetsAll()
    res.json({ tweets: tweets })
}

/**
 * Create a new tweet for the authenticated user.
 */
export async function createTweet(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const { message } = req.body as { message: string }

    if (!message) {
        return res.status(400).json({ message: "Tweet id is not valid" })
    }
    
    if (!req.session) {
        return res.status(404).json({ message: "User not authenticated" })
    }

    const tweet = await tweetService.createTweet(message, req.session.username)
    res.json({ message: "Tweet created", data: tweet })
}

/**
 * Delete a tweet authored by the authenticated user.
 */
export async function deleteTweet(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const { tweetId } = req.params

    const tweetIdInt = parseInt(tweetId as string) ?? null
    if (tweetIdInt === null)
        return res.status(400)
            .json({ message: "Tweet id is not valid" })
    
    const tweet = await tweetService.getTweetById(tweetIdInt)
    if (!tweet) 
        return res.status(404)
            .json({ message: "Tweet not found" })

    if (!req.session || req.session.username !== tweet.author)
        return res.status(403)
            .json({ message: "Tweets can only be deleted by their author" })

    await tweetService.deleteTweet(tweet.id)

    res.json({ message: "Tweet deleted", tweet: tweet })
}