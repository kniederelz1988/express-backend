/**
 * Tweet entity stored in the tweet service.
 */
export type Tweet = {
    /** Numeric tweet id. */
    id: number,
    /** Text content of the tweet. */
    text: string,
    /** Author username. */
    author: string
}