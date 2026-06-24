import { NextFunction, Request, Response } from "express";
import { getUsers as getUsersService, getUserByUsername as getUserByUsernameService } from "./users.service.js";

export async function getUsers(req: Request, res: Response, next: NextFunction) {
    try {
        const tweets = await getUsersService()
        res.json(tweets)
    } catch (err) {
        next(err)
    }
}

export async function getUserByUsername(req: Request, res: Response, next: NextFunction) {
    try {
            const { username } = req.params
    
            const usernameStr = username as string
            if (!usernameStr) {
                return res.status(404)
                    .json({ message: "Username is not valid" })
            }
    
            const user = await getUserByUsernameService(usernameStr)
            if (!user) {
                return res.status(404)
                    .json({ message: "User does not exist" })
            }
    
            res.json(user)
        } catch (err) {
            next(err)
        }
}