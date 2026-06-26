import { randomUUID } from 'crypto';

import { Session, SessionId } from '@features/auth/types/SessionTypes.js';

import { SessionNotActiveError } from '@features/auth/auth.errors.js';

const sessions = new Map<SessionId, Session>();

async function createSession(username: string) {
    const session = {
        id: randomUUID(),
        username: username,
        createdAt: new Date()
    }
    sessions.set(session.id, session)

    return session.id
}
async function deleteSession(id: string) {
    if (!sessions.delete(id))
        throw new SessionNotActiveError()    
}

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