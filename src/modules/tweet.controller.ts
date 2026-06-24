import { Request, Response, NextFunction } from "express"
import tweetService from "./tweet.service.js"
import { AuthenticatedRequest } from "./auth.controller.js"

export async function getTweet(req: Request, res: Response, next: NextFunction) {
    try {
        const { tweetId } = req.params

        const tweetIdInt = parseInt(tweetId as string) ?? null
        if (tweetIdInt === null) {
            return res.status(400)
                .json({ message: "Tweet id is not valid" })
        }

        const tweet = await tweetService.getTweetById(tweetIdInt)
        if (!tweet) {
            return res.status(404)
                .json({ message: "Tweet does not exist" })
        }

        res.json(tweet)
    } catch (err) {
        next(err)
    }
}
export async function getAllTweets(req: Request, res: Response, next: NextFunction) {
    try {
        const tweets = await tweetService.getTweetsAll()
        res.json(tweets)
    } catch (err) {
        next(err)
    }
}

export async function createTweet(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
        const user = req.user ?? null
        if (!req.authenticated || !user) {
            return res.status(403)
                .json({ message: "User not authenticated" })
        }

        const { message } = req.body
        if (!message) {
            return res.status(400)
                .json({ message: "Message not valid" })
        }

        const tweet = await tweetService.createTweet(message, user.username)
        res.json({ message: "Tweet created", data: tweet })
    } catch (err) {
        next(err)
    }
}
export async function deleteTweet(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
        const user = req.user ?? null
        if (!req.authenticated || !user) {
            return res.status(403)
                .json({ message: "User not authenticated" })
        }

        const { tweetId } = req.params
        const tweetIdInt = parseInt(tweetId as string) ?? null
        if (tweetIdInt === null) {
            return res.status(400)
                .json({ message: "Tweet id is not valid" })
        }

        const tweet = await tweetService.getTweetById(tweetIdInt)
        if (!tweet) {
            return res.status(404)
                .json({ message: "Tweet does not exist" })
        }

        if (tweet.author !== user.username) {
            return res.status(403)
                .json({ message: "Tweets can only be deleted by their author" })
        }

        if(!await tweetService.deleteTweet(tweet.id)) {
            return res.status(400)
                .json({ message: "Something went wrong" })
        }

        res.json({ message: "Tweet deleted", tweet: tweet })
    } catch (err) {
        next(err)
    }
}