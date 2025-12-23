/**
 * Generates Secret Santa pairings using a single cycle approach.
 * This guarantees no one picks themselves and there are no subgroups.
 * A -> B -> C -> ... -> A
 * 
 * @param {string[]} names - List of participant names
 * @returns {{giver: string, receiver: string}[]} Array of pairings
 */
export function generatePairings(names) {
    if (!names || names.length < 2) {
        throw new Error("Need at least 2 participants to generate pairings.");
    }

    // Create a copy and shuffle it
    const shuffled = [...names];

    // Fisher-Yates shuffle
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const pairings = [];

    for (let i = 0; i < shuffled.length; i++) {
        const giver = shuffled[i];
        // Receiver is the next person in the list, wrapping around to the start
        const receiver = shuffled[(i + 1) % shuffled.length];

        pairings.push({ giver, receiver });
    }

    return pairings;
}
