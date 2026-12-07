import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const keyword = (request.nextUrl.searchParams.get('q') || '').trim().slice(0, 80)
  const url = new URL('https://catalog.roblox.com/v1/search/items/details')
  url.searchParams.set('Limit', '30')
  if (keyword) url.searchParams.set('Keyword', keyword)
  try {
    const response = await fetch(url, { next: { revalidate: 300 }, signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error('Catalog unavailable')
    const result = await response.json()
    const items = Array.isArray(result.data) ? result.data.filter((item: { id?: unknown; itemType?: unknown }) => Number.isSafeInteger(item.id) && (item.itemType === 'Asset' || item.itemType === 'Bundle')) : []
    const assetIds = items.filter((item: { itemType: string }) => item.itemType === 'Asset').map((item: { id: number }) => item.id)
    const bundleIds = items.filter((item: { itemType: string }) => item.itemType === 'Bundle').map((item: { id: number }) => item.id)
    const images = new Map<number, string>()
    for (const [type, ids] of [['assets', assetIds], ['bundles/thumbnails', bundleIds]] as const) {
      if (!ids.length) continue
      const thumbnails = new URL(`https://thumbnails.roblox.com/v1/${type}`)
      thumbnails.searchParams.set(type === 'assets' ? 'assetIds' : 'bundleIds', ids.join(','))
      thumbnails.searchParams.set('size', '420x420')
      thumbnails.searchParams.set('format', 'Png')
      thumbnails.searchParams.set('isCircular', 'false')
      const response = await fetch(thumbnails, { next: { revalidate: 300 }, signal: AbortSignal.timeout(10000) })
      if (!response.ok) continue
      const result = await response.json()
      for (const image of result.data || []) if (image.state === 'Completed' && typeof image.imageUrl === 'string' && image.imageUrl.startsWith('https://tr.rbxcdn.com/')) images.set(image.targetId, image.imageUrl)
    }
    return NextResponse.json({ items: items.map((item: { id: number; itemType: string; name: string; creatorName: string; price: number | null; lowestPrice: number | null; priceStatus: string | null }) => ({ id: item.id, type: item.itemType, name: item.name, creator: item.creatorName, price: item.lowestPrice ?? item.price, priceStatus: item.priceStatus, image: images.get(item.id) || null })) })
  } catch {
    return NextResponse.json({ error: 'Roblox catalog is temporarily unavailable. Please try again.' }, { status: 503 })
  }
}
