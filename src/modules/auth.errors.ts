import { NextFunction, Request, Response } from "express";
import { SessionDataInvalidError, SessionIdInvalidError, SessionNotActiveError } from "./errors/AuthErrors.js";

const handleAuthErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SessionIdInvalidError) {
        return res.status(400)
            .json({ message: err.message })
    }

    if (err instanceof SessionDataInvalidError) {
        return res.status(401)
            .json({ message: err.message })
    }

    if (err instanceof SessionNotActiveError) {
        return res.status(404)
            .json({ message: err.message })
    }

    next(err)
}

export default handleAuthErrors