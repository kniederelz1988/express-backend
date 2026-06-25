import { NextFunction, Request, Response } from "express"
import { UserDataInvalidError } from "./errors/UserErrors.js"

const handleUserErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof UserDataInvalidError) {
        return res.status(400)
            .json({ message: err.message })
    }
    
    next(err)
}

export default handleUserErrors