// return res.status(403).json({ message: "Tweets can only be deleted by their author" })
export class NotAuthorizedError extends Error {
    constructor(message: string) {
        super(message)
        this.name = new.target.name
    }
}
// return res.status(404).json({ "error": "Wrong password"})
export class NotFoundError extends Error {
    constructor(message: string) {
        super(message)
        this.name = new.target.name
    }
}

