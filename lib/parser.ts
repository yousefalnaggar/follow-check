import { InstagramUser } from "@/types"

interface StringData {
  value: string
  href: string
  timestamp: number
}

interface RawEntry {
  title?: string
  string_list_data?: StringData[]
}

function extractUsers(entries: RawEntry[]): InstagramUser[] {
  return entries.flatMap((entry) => {
    const items = entry.string_list_data ?? []

    // Followers format: username is in string_list_data[].value
    if (items.length > 0 && items[0].value) {
      return items
        .filter((item) => item?.value)
        .map((item) => ({
          username: item.value,
          href: item.href,
          timestamp: item.timestamp,
        }))
    }

    // Following format: username is in entry.title, href is in string_list_data[0].href
    if (entry.title) {
      const href = items[0]?.href ?? `https://www.instagram.com/_u/${entry.title}`
      const timestamp = items[0]?.timestamp
      return [{ username: entry.title, href, timestamp }]
    }

    return []
  })
}

export async function parseFollowers(file: File): Promise<InstagramUser[]> {
  const text = await file.text()
  const data = JSON.parse(text)

  // Format: array at root
  if (Array.isArray(data)) {
    return extractUsers(data)
  }

  // Format: { followers_1: [...] } or any object with a single array value
  if (typeof data === "object" && data !== null) {
    const arrayVal = Object.values(data).find(Array.isArray) as RawEntry[] | undefined
    if (arrayVal) return extractUsers(arrayVal)
  }

  throw new Error(
    "Unexpected followers file format. Make sure you uploaded followers_1.json from your Instagram export."
  )
}

export async function parseFollowing(file: File): Promise<InstagramUser[]> {
  const text = await file.text()
  const data = JSON.parse(text)

  // Format: { relationships_following: [...] }
  if (data?.relationships_following && Array.isArray(data.relationships_following)) {
    return extractUsers(data.relationships_following)
  }

  // Format: plain array (some export versions)
  if (Array.isArray(data)) {
    return extractUsers(data)
  }

  // Format: any object with a single array value
  if (typeof data === "object" && data !== null) {
    const arrayVal = Object.values(data).find(Array.isArray) as RawEntry[] | undefined
    if (arrayVal) return extractUsers(arrayVal)
  }

  throw new Error(
    "Unexpected following file format. Make sure you uploaded following.json from your Instagram export."
  )
}
