import { Request } from "express";
import { Session } from "@features/auth/types/SessionTypes.js";

export interface AuthenticatedRequest extends Request {
    session?: Session
}
