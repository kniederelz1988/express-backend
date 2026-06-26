import userData from '@data/users.json' with { type: 'json' }

type User = {
    id: string,
    password:           string,
    username:           string,
    fullName:           string,
    profileDescription: string
}
const users: User[] = Array.from(userData)

async function getUsers() {
    return users.map(({ password, ...user }) => user);
}
async function getUserByUsername(username: string) {
    return users.find(t => t.username == username) ?? null
}

export default {
    getUsers,
    getUserByUsername
}