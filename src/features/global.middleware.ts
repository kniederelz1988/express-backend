import { NextFunction, Request, Response } from "express";
import { NotAuthorizedError, NotFoundError } from "./global.errors.js";

/**
 * Global middleware for handling application-level errors.
 *
 * Converts known errors into appropriate HTTP responses.
 */

/**
 * Handle global application errors and convert them into HTTP responses.
 */
const handleGlobalErrors = (err: Error, _: Request, res: Response, next: NextFunction) => {
    if (err instanceof NotAuthorizedError) {
        return res.status(403)
            .json({ message: err.message })
    }

    if (err instanceof NotFoundError) {
        return res.status(404)
            .json({ message: err.message })
    }

    next(err)
}

export default handleGlobalErrors