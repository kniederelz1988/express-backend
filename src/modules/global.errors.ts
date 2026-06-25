import { NextFunction, Request, Response } from "express";
import { NotAuthorizedError, NotFoundError } from "./errors/GlobalsErrors.js";

const handleGlobalErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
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