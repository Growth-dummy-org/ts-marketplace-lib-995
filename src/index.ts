// TypeScript marketplace utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-marketplace-token-123'

export interface MarketplaceOptions {
  name: string
  category?: any // 'any' weakens typing (smell)
}

export function createMarketplace(opts: MarketplaceOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
