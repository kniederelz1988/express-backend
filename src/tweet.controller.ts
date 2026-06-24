import { Request, Response, NextFunction } from "express"
import { getTweetsAll, getTweetById, createTweet as createTweetService, deleteTweet as deleteTweetService } from "./tweet.service.js"

export async function getTweet(req: Request, res: Response, next: NextFunction) {
    try {
        const { tweetId } = req.params

        const tweetIdInt = parseInt(tweetId as string) ?? null
        if (tweetIdInt === null) {
            return res.status(404)
                .json({ message: "Tweet id is not valid" })
        }

        const tweet = await getTweetById(tweetIdInt)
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
        const tweets = await getTweetsAll()
        res.json(tweets)
    } catch (err) {
        next(err)
    }
}

export async function createTweet(req: Request, res: Response, next: NextFunction) {
    try {
        const { message } = req.body

        if (!message) {
            return res.status(404)
                .json({ message: "Message or Author not valid" })
        }

        const tweet = await createTweetService(message, "dummyauthor")
        res.json({ message: "Tweet created", data: tweet })
    } catch (err) {
        next(err)
    }
}
export async function deleteTweet(req: Request, res: Response, next: NextFunction) {
    try {
        const { tweetId } = req.params

        const tweetIdInt = parseInt(tweetId as string) ?? null
        if (tweetIdInt === null) {
            return res.status(404)
                .json({ message: "Tweet id is not valid" })
        }

        const tweet = await deleteTweetService(tweetIdInt)
        console.log(tweet)
        if (!tweet) {
            return res.status(404)
                .json({ message: "Tweet could not be deleted. Maybe the id was not a valid tweet id?" })
        }

        res.json({ message: "Tweet deleted", tweet: tweet })
    } catch (err) {
        next(err)
    }
}