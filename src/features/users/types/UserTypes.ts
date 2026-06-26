/**
 * User entity stored in the user service.
 */
export type User = {
    /** Unique user identifier. */
    id: string,
    /** Hashed or raw password stored in data source. */
    password:           string,
    /** Username used for login and lookup. */
    username:           string,
    /** Full display name for the user. */
    fullName:           string,
    /** Short profile description. */
    profileDescription: string
}