import { NextFunction, Request, Response } from "express";

import { AuthenticatedRequest } from "@features/auth/types/AuthTypes.js";

import authService from "@features/auth/auth.service.js";
import sessionService from "@features/auth/session.service.js";

export async function login(req: Request, res: Response, next: NextFunction) {
    const { username, password } = req.body

    await authService.checkCredentials(username, password)
    
    const sessionId = await sessionService.createSession(username)  
    res.cookie('sessionId', sessionId, {
        httpOnly: true,
        secure: false, // true if https
        sameSite: 'lax'
    })
    res.json({ message: "Login succeeded!" })
}
export async function logout(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const sessionId = req.session!.id
    if (!sessionId) {
        return res.status(400).json("Session id invalid")
    }  

    await sessionService.deleteSession(sessionId)

    res.clearCookie('sessionId', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    })
    res.json({ "message": "Logged out" })
}