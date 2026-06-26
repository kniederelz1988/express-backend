/**
 * Extended Express request interface that includes session metadata.
 */
import { Request } from "express";
import { Session } from "@features/auth/types/SessionTypes.js";

export interface AuthenticatedRequest extends Request {
    /**
     * Optional session data loaded by authentication middleware.
     */
    session?: Session
}
