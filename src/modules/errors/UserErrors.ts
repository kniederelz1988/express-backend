// return res.status(400).json({ message: "Username is not valid" })
export class UserDataInvalidError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}
