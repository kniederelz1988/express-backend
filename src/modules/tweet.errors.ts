import { NextFunction, Request, Response } from "express"
import { TweetDataInvalidError, TweetNotFoundError } from "./errors/TweetErrors.js"

const handleTweetErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof TweetDataInvalidError) {
        return res.status(400)
            .json({ message: err.message })
    }

    if (err instanceof TweetNotFoundError) {
        return res.status(404)
            .json({ message: err.message })
    }

    next(err)
}

export default handleTweetErrors