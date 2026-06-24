import { NextFunction, Request, Response } from "express";
import authService from "./auth.service.js";

type User = {
    id: string,
    password: string,
    username: string,
    fullName: string,
    profileDescription: string
}

export interface AuthenticatedRequest extends Request {
    authenticated?: boolean
    user?: User
}

export async function checkAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const sessionId = req.cookies.sessionId as string
    if (!sessionId) {
        return res.status(400).json({ "error": "Session id not valid"})
    }

    const user = await authService.getUserFromSessionId(sessionId)
    if (!user) {
        return res.status(404).json({ "error": "User not signed in" })
    }

    req.authenticated = true
    req.user = user
    next()
}

export async function login(req: Request, res: Response, next: NextFunction) {
    const { username, password } = req.body

    const sessionId = await authService.login(username, password)
    if (!sessionId) {
        return res.status(403).json({ "error": "Wrong password"})
    }

    res.cookie('sessionId', sessionId, {
        httpOnly: true,
        secure: false, // true if https
        sameSite: 'lax'
    })
    res.json({ message: "Login succeeded!" })
}
export async function logout(req: Request, res: Response, next: NextFunction) {
    const sessionId = req.cookies.sessionId as string
    if (!sessionId) {
        return res.status(400).json({ "error": "Session id not valid"})
    }

    if (!await authService.logout(sessionId)) {
        return res.status(404).json({ "error": "User not signed in" })
    }

    res.clearCookie('sessionId', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    })
    res.json({ "message": "Logged out" })
}

export async function me(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    if(!req.authenticated) {
        return res.status(403).json({ "error": "Not authenticated" })
    }

    const user = req.user
    if (!user) {
        return res.status(404).json({ "error": "User not fount"})
    }
    
    res.json({ "data": user })
}