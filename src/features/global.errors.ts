/**
 * Global error types used across multiple feature modules.
 *
 * NotAuthorizedError: Indicates that the request is not authorized.
 * NotFoundError: Indicates that a requested resource was not found.
 */
export class NotAuthorizedError extends Error {
    constructor(message: string) {
        super(message)
        this.name = new.target.name
    }
}

/**
 * Error thrown when a requested resource cannot be located.
 */
export class NotFoundError extends Error {
    constructor(message: string) {
        super(message)
        this.name = new.target.name
    }
}

