import userData from '../data/users.json' with { type: 'json' }
import { randomUUID } from 'crypto';

const userpasswords = new Map<string, string>(
    userData.map(entry => [entry.username, entry.password])
)

const sessions = new Map<string, string>();

async function login(username: string, password: string) {
    const pwd = userpasswords.get(username)
    if (pwd !== password) {
        return null
    }

    const sessionId = randomUUID()
    sessions.set(sessionId, username)

    return sessionId
}
async function logout(sessionId: string) {
    return sessions.delete(sessionId)
}

async function getUserFromSessionId(sessionId: string) {
    if (!sessions.has(sessionId))
        return null

    const username = sessions.get(sessionId)
    if (!username)
        return null

    return userData.find(t => t.username === username) ?? null
}

export default {
    login,
    logout,
    getUserFromSessionId
}