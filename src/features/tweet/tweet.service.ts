import tweetData from '@data/tweets.json' with { type: 'json' }
import { NotFoundError } from '@features/global.errors.js'

type Username = string

type Tweet = {
    id: number,
    text: string,
    author: Username
}
const tweets: Tweet[] = Array.from(tweetData)

async function getTweetsAll() {
    return tweets
}
async function getTweetById(id: number) {
    return tweets.find(t => t.id == id) ?? null
}

async function createTweet(text: string, author: Username) {
    const currentId = tweets[tweets.length - 1]?.id ?? -1

    const tweet = {
        id:     currentId + 1,
        text:   text,
        author: author
    }
    tweets.push(tweet)

    return tweet
}
async function deleteTweet(id: number) {
    const tIndex = tweets.findIndex(t => t.id == id)
    if (tIndex === -1)
        throw new NotFoundError("Tweet not found")

    tweets.splice(tIndex, 1).length > 0
}

export default {
    getTweetsAll,
    getTweetById,
    createTweet,
    deleteTweet
}