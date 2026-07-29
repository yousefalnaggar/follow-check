export interface InstagramUser {
  username: string
  href: string
  timestamp?: number
}

export type RelationshipCategory = "not_following_back" | "you_dont_follow" | "mutual"

export interface ComparisonResult {
  notFollowingBack: InstagramUser[]
  youDontFollow: InstagramUser[]
  mutual: InstagramUser[]
}
