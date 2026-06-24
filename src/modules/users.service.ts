import userData from '../data/users.json' with { type: 'json' }

type User = {
    id: string,
    password:           string,
    username:           string,
    fullName:           string,
    profileDescription: string
}
const users: User[] = Array.from(userData)

export async function getUsers() {
    return users.map(({ password, ...user }) => user);
}
export async function getUserByUsername(username: string) {
    return users.find(t => t.username == username) ?? null
}