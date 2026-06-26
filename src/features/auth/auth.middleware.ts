/**
 * Authentication middleware for route protection and error handling.
 */
import { NextFunction, Request, Response } from "express"

import sessionService from "@features/auth/session.service.js"
import { AuthenticatedRequest } from "@features/auth/types/AuthTypes.js"
import { SessionDataInvalidError, SessionNotActiveError } from "@features/auth/auth.errors.js"

/**
 * Guard routes by requiring an active session cookie.
 */
export async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const sessionId = req.cookies.sessionId
    if (!sessionId) 
        return res.status(400).json({ message: "Session id invalid" })

    req.session = await sessionService.getSession(sessionId)
    next()
}

/**
 * Handle authentication errors and translate them into HTTP responses.
 */
export const handleAuthErrors = (err: Error, _: Request, res: Response, next: NextFunction) => {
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