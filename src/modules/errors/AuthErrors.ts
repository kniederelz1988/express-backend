// return res.status(400).json({ "error": "Session id not valid"})
export class SessionIdInvalidError extends Error {
    constructor() {
        super(`Session id invalid`);
        this.name = new.target.name;
    }
}
// return res.status(401).json({ "error": "Session id not valid"})
export class SessionDataInvalidError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}
// return res.status(404).json({ "error": "Session not active" })
export class SessionNotActiveError extends Error {
    constructor() {
        super(`Session not active`);
        this.name = new.target.name;
    }
}
