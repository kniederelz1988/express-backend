/**
 * Session service for creating, deleting, and retrieving in-memory sessions.
 */

import { randomUUID } from 'crypto';

import { Session, SessionId } from '@features/auth/types/SessionTypes.js';

import { SessionNotActiveError } from '@features/auth/auth.errors.js';

const sessions = new Map<SessionId, Session>();

/**
 * Create a new session for the given username.
 *
 * Generates a UUID, stores the session, and returns the session id.
 */
async function createSession(username: string) {
    const session = {
        id: randomUUID(),
        username: username,
        createdAt: new Date()
    }
    sessions.set(session.id, session)

    return session.id
}

/**
 * Delete an active session by id.
 *
 * Throws SessionNotActiveError when the session does not exist.
 */
async function deleteSession(id: string) {
    if (!sessions.delete(id))
        throw new SessionNotActiveError()    
}

/**
 * Retrieve a session by its session id.
 *
 * Throws SessionNotActiveError when the session is missing.
 */
async function getSession(sessionId: string) {
    const session = sessions.get(sessionId)
    if (!session)
        throw new SessionNotActiveError()

    return session
}

export default {
    createSession,
    deleteSession,
    getSession
} 