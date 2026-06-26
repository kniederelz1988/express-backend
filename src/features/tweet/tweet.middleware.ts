import { NextFunction, Request, Response } from "express"

export const handleTweetErrors = (err: Error, _req: Request, _res: Response, next: NextFunction) => {
    next(err)
}