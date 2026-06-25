import userData from '../data/users.json' with { type: 'json' }
import { randomUUID } from 'crypto';
import { NotFoundError } from './errors/GlobalsErrors.js';
import { SessionDataInvalidError, SessionNotActiveError } from "./errors/AuthErrors.js";

const userpasswords = new Map<string, string>(
    userData.map(entry => [entry.username, entry.password])
)

const sessions = new Map<string, string>();

async function login(username: string, password: string) {
    const pwd = userpasswords.get(username)
    if (!pwd || pwd !== password)
        throw new SessionDataInvalidError(`Login data invalid`)

    const sessionId = randomUUID()
    sessions.set(sessionId, username)

    return sessionId
}
async function logout(sessionId: string) {
    if (!sessions.delete(sessionId))
        throw new SessionNotActiveError()    
}

async function getUserFromSessionId(sessionId: string) {
    const sessionUsername = sessions.get(sessionId) ?? null
    if (!sessionUsername)
        throw new SessionNotActiveError()

    const user = userData.find(t => t.username === sessionUsername)
    if (!user)
        throw new NotFoundError(`Username (${sessionUsername}) not found`)
    
    return user
}

export default {
    login,
    logout,
    getUserFromSessionId
}