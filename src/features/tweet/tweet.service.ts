/**
 * Tweet service with in-memory tweet storage and lookup logic.
 */

import tweetData from '@data/tweets.json' with { type: 'json' }
import { NotFoundError } from '@features/global.errors.js'
import { Tweet } from '@features/tweet/types/TweetTypes.js'

const tweets: Tweet[] = Array.from(tweetData)

/**
 * Return all stored tweets.
 */
async function getTweetsAll() {
    return tweets
}

/**
 * Find a tweet by id.
 */
async function getTweetById(id: number) {
    return tweets.find(t => t.id == id) ?? null
}

/**
 * Create a new tweet with the next available id.
 */
async function createTweet(text: string, author: string) {
    const currentId = tweets[tweets.length - 1]?.id ?? -1

    const tweet = {
        id:     currentId + 1,
        text:   text,
        author: author
    }
    tweets.push(tweet)

    return tweet
}

/**
 * Delete a tweet by id.
 *
 * Throws NotFoundError when the tweet does not exist.
 */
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