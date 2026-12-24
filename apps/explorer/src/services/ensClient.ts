import { createPublicClient, fallback, http } from 'viem'
import { mainnet } from 'viem/chains'

/**
 * Ethereum mainnet client, for ENS only: every ENS name resolves from there.
 * `batch` groups the lookups of a leaderboard page into one HTTP request.
 */
export const ensClient = createPublicClient({
  chain: mainnet,
  transport: fallback([
    http('https://ethereum.publicnode.com', { batch: true }),
    http(), // viem default as last resort
  ]),
})
