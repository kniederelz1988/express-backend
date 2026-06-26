/**
 * User service for in-memory user retrieval.
 */

import userData from '@data/users.json' with { type: 'json' }
import { User } from '@features/users/types/UserTypes.js';

const users: User[] = Array.from(userData)

/**
 * Return all users without exposing passwords.
 */
async function getUsers() {
    return users.map(({ password, ...user }) => user);
}

/**
 * Find a user by username.
 */
async function getUserByUsername(username: string) {
    return users.find(t => t.username == username) ?? null
}

export default {
    getUsers,
    getUserByUsername
}