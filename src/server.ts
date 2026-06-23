import express, { Request, Response, NextFunction} from 'express'
import cookieParser from 'cookie-parser'

import users from './data/users.json' with { type: 'json' }
import userpasswords from './data/userpassword.json' with { type: 'json' }
import { randomUUID } from 'crypto';

const userPasswordMap = new Map<string, string>(
    userpasswords.map(entry => Object.entries(entry)[0] as [string, string])
);

const PORT = 3000
const app = express()

const messages: string[] = []

app.use(express.json());
app.use(cookieParser())

app.get('/', (_req, res) => {
  res.send('Hello, Syntax!')
})

app.get('/hello', (_req, res) => {
    res.status(200).send('Syntax!')
})

app.post('/messages', (req, res) => {
    const { user, message } = req.body
    messages.push(`${user}: ${message}`)
    
    res.json({
        message: "Message received",
        data: message
    })
})
app.get('/messages', (_req, res) => {
    res.status(200).json({
        message: "All posted messages",
        data: messages
    })
})

app.get('/health', (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running",
        timestamp: new Date(Date.now()).toISOString()
    })
})

app.get('/greet/:name', (req, res) => {
    const { name } = req.params
    const { lang, shout } = req.query

    const greeting = (lang === 'en') ? "Welcome" : "Willkommen"
    const message = `Hi, ${name}! ${ shout == "true" ? greeting.toUpperCase() : greeting}.`

    res.status(200).json( {
        message: message
    })
})

app.get('/users/', (_req, res) => {
    res.status(200).json(users)
})
app.get('/users/id/:id', (req, res) => {
    const { id } = req.params

    const user = users.find(t => t.id == id)

    res.status(200).json(user || "no user found")
})
app.get('/users/username/:username', (req, res) => {
    const { username } = req.params

    const user = users.find(t => t.username == username)

    res.status(200).json(user || "no user found")
})

interface AuthenticatedRequest extends Request {
  user?: Username;
}
interface CanDeleteTweetRequest extends AuthenticatedRequest {
    tweet?: Tweet;
}

type Username = string
const sessions = new Map<string, Username>();

const checkAuth = (
    req: AuthenticatedRequest, 
    res: Response, 
    next: NextFunction
) => {
    const sessionId = req.cookies.sessionId
    const userSession = sessions.get(sessionId)

    if (!userSession) {
        return res.status(401)
            .json({ error: "Please sign in!" })
    }

    req.user = userSession
    next()
}
const canDeleteTweet = (
    req: CanDeleteTweetRequest,
    res: Response,
    next: NextFunction
) => {
    const { id } = req.params 

    const tId = parseInt(id as string)
    const tweet = tweets.find(t => t.id === tId)
    if (!tweet) {
        return res.status(404).json({ "error": "Tweet not found" })
    }

    if (tweet.author !== req.user) {
        return res.status(403).json({ "error": "Not allowed" })
    }

    req.tweet = tweet
    next()
}

app.post('/auth/login', (req, res) => {
    const { username, password } = req.body

    const pwd = userPasswordMap.get(username)
    if (!pwd && password !== pwd) {
        return res.status(401).json({ error: "Invalid credentials" })
    }

    const sessionId = randomUUID()
    sessions.set(sessionId, username)
    res.cookie('sessionId', sessionId, {
        httpOnly: true,
        secure: false, // true if https
        sameSite: 'lax'
    })
    res.json({ message: "Login succeeded!" })
})
app.post('/auth/logout', (req, res) => {
    const sessionId = req.cookies.sessionId

    if (!sessions.delete(sessionId)) {
        return res.status(401).json({ "error": "Not signed in" })
    }

    res.clearCookie('sessionId', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    })
    res.status(200).json({ "success": true, "message": "Logged out" })
})
app.get('/me', (req, res) => {
    const sessionId = req.cookies.sessionId

    const username = sessions.get(sessionId)
    if (!username) {
        return res.status(401).json({ "error": "Not sign in" })
    }

    res.status(200).json({ "username": username })
})

type Tweet = {
    id: number,
    text: string,
    author: Username
}
const tweets: Tweet[] = []
app.post('/tweets', checkAuth, (req: AuthenticatedRequest, res: Response) => {
    const { text } = req.body

    const tweet = { id: tweets.length, text: text, author: req.user! }
    tweets.push(tweet)
    return res.status(200).json(tweet)
})
app.get('/tweets/all', checkAuth, (req: AuthenticatedRequest, res: Response) => {
    const result = tweets.filter(t => t.author === req.user)
    res.status(200).json(result)
})
app.delete('/tweets/:id', checkAuth, canDeleteTweet, (req: CanDeleteTweetRequest, res: Response) => {
    const tIndex = tweets.findIndex(t => t.id == req.tweet?.id)
    tweets.splice(tIndex, 1)

    res.status(200).json({ "success": true })
})

app.listen(PORT, () => {
  console.log(`Server listening on port: ${PORT}`)
})