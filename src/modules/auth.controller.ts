import { NextFunction, Request, Response } from "express";
import authService from "./auth.service.js";
import { SessionIdInvalidError, SessionNotActiveError } from "./errors/AuthErrors.js";

type User = {
    id: string,
    password: string,
    username: string,
    fullName: string,
    profileDescription: string
}

export interface AuthenticatedRequest extends Request {
    authenticatedUser?: User
}

export async function checkAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
        const sessionId = req.cookies.sessionId as string
        if (!sessionId) 
            throw new SessionIdInvalidError()

        req.authenticatedUser = await authService.getUserFromSessionId(sessionId)
        next()
    } catch(err) {
        next(err)
    }
}

export async function login(req: Request, res: Response, next: NextFunction) {
    try {
        const { username, password } = req.body

        const sessionId = await authService.login(username, password)
        res.cookie('sessionId', sessionId, {
            httpOnly: true,
            secure: false, // true if https
            sameSite: 'lax'
        })
        res.json({ message: "Login succeeded!" })
    } catch(err) {
        next(err)
    }
}
export async function logout(req: Request, res: Response, next: NextFunction) {
    try {
        const sessionId = req.cookies.sessionId as string
        if (!sessionId) 
            throw new SessionIdInvalidError()

        await authService.logout(sessionId)

        res.clearCookie('sessionId', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax'
        })
        res.json({ "message": "Logged out" })
    } catch(err) {
        next(err)
    }
}

export async function me(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
        const user = req.authenticatedUser
        if (!user)
            throw new SessionNotActiveError()
        
        res.json({ "data": user })
    } catch(err) {
        next(err)
    }
}