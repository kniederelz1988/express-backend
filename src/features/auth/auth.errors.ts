export class SessionDataInvalidError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}

export class SessionNotActiveError extends Error {
    constructor() {
        super(`Session not active`);
        this.name = new.target.name;
    }
}