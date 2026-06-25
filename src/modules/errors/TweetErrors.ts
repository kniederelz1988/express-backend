// return res.status(400).json({ message:  })

export class TweetDataInvalidError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}
// return res.status(404).json({ message: "" })
export class TweetNotFoundError extends Error {
    constructor() {
        super("Tweet not found");
        this.name = new.target.name;
    }
}
