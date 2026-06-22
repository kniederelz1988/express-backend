import express from 'express'

import users from './data/users.json' with { type: 'json' }

const PORT = 3000
const app = express()

const messages: string[] = []

app.use(express.text());

app.get('/', (_req, res) => {
  res.send('Hello, Syntax!')
})

app.get('/hello', (_req, res) => {
    res.status(200).send('Syntax!')
})

app.post('/messages', (req, res) => {
    const message = req.body
    messages.push(message)
    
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

app.listen(PORT, () => {
  console.log(`Server listening on port: ${PORT}`)
})