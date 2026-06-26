/**
 * Authentication-specific error classes used by auth feature.
 */
export class SessionDataInvalidError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}

/**
 * Thrown when a required session is missing or inactive.
 */
export class SessionNotActiveError extends Error {
    constructor() {
        super(`Session not active`);
        this.name = new.target.name;
    }
}