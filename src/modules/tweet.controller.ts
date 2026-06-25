import { Request, Response, NextFunction } from "express"
import tweetService from "./tweet.service.js"
import { AuthenticatedRequest } from "./auth.controller.js"
import { NotFoundError, NotAuthorizedError } from "./errors/GlobalsErrors.js"
import { TweetNotFoundError, TweetDataInvalidError } from "./errors/TweetErrors.js"

export async function getTweet(req: Request, res: Response, next: NextFunction) {
    const { tweetId } = req.params

    const tweetIdInt = parseInt(tweetId as string) ?? null
    if (tweetIdInt === null)
        throw new TweetDataInvalidError("Tweet id is not valid")
    
    const tweet = await tweetService.getTweetById(tweetIdInt)
    if (!tweet)
        throw new TweetNotFoundError()

    res.json(tweet)
}
export async function getAllTweets(req: Request, res: Response, next: NextFunction) {
    const tweets = await tweetService.getTweetsAll()
    res.json(tweets)
}

export async function createTweet(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    if (!req.authenticatedUser)
        throw new NotFoundError("User not authenticated")

    const { message } = req.body
    if (!message)
        throw new TweetDataInvalidError("Text is required")

    const tweet = await tweetService.createTweet(message, req.authenticatedUser.username)
    res.json({ message: "Tweet created", data: tweet })
}
export async function deleteTweet(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const { tweetId } = req.params

    const tweetIdInt = parseInt(tweetId as string) ?? null
    if (tweetIdInt === null)
        throw new TweetDataInvalidError("Tweet id is not valid")
    
    const tweet = await tweetService.getTweetById(tweetIdInt)
    if (!tweet) 
        throw new TweetNotFoundError()

    if (!req.authenticatedUser || req.authenticatedUser.username !== tweet.author)
        throw new NotAuthorizedError("Tweets can only be deleted by their author")

    await tweetService.deleteTweet(tweet.id)

    res.json({ message: "Tweet deleted", tweet: tweet })
}