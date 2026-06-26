import userData from '@data/users.json' with { type: 'json' }

import { SessionDataInvalidError } from '@features/auth/auth.errors.js'

const userpasswords = new Map<string, string>(
    userData.map(entry => [entry.username, entry.password])
)

/**
 * Validate the provided username and password pair.
 *
 * Throws SessionDataInvalidError when credentials are invalid.
 */
async function checkCredentials(username: string, password: string) {
    const pwd = userpasswords.get(username)
    if (!pwd || pwd !== password)
        throw new SessionDataInvalidError(`Login data invalid`)

    return true
}

export default {
    checkCredentials
}