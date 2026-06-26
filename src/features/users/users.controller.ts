/**
 * User controller handlers for public and authenticated user retrieval.
 */
import { NextFunction, Request, Response } from "express";

import userService from "@features/users/users.service.js";
import { AuthenticatedRequest } from "@features/auth/types/AuthTypes.js";

export async function getUsers(_: Request, res: Response, next: NextFunction) {
    const users = await userService.getUsers()
    res.json({ data: users })
}
/**
 * Return a user profile by username.
 */
export async function getUserByUsername(req: Request, res: Response, next: NextFunction) {
    const { username } = req.params as { username: string }

    if (!username) {
        return res.status(400).json({ message: "Username is not valid" })
    }   

    const user = await userService.getUserByUsername(username)
    if (!user) {
        return res.status(404).json({ message: "User does not exist" })
    } 

    res.json({ data: user })
}

/**
 * Return the authenticated user's profile.
 */
export async function getMe(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const session = req.session
    if (!session) {
        return res.status(404).json({ message: "Session not active" })
    }  

    const user = await userService.getUserByUsername(session.username)
    if (!user) {
        return res.status(404).json({ message: "User does not exist" })
    } 

    res.json({ data: user })
}