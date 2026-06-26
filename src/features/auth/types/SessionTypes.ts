/**
 * Unique identifier for an authenticated session.
 */
export type SessionId = string;

/**
 * Stored session data for an authenticated user.
 */
export type Session = {
    /** Unique session id. */
    id: SessionId,
    /** Username associated with the session. */
    username: string,
    /** Creation timestamp for the session. */
    createdAt: Date
}