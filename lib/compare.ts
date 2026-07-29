import { InstagramUser, ComparisonResult } from "@/types"

export function compareFollows(
  followers: InstagramUser[],
  following: InstagramUser[]
): ComparisonResult {
  const followerSet = new Set(followers.map((u) => u.username.toLowerCase()))
  const followingSet = new Set(following.map((u) => u.username.toLowerCase()))

  // You follow them but they don't follow you back
  const notFollowingBack: InstagramUser[] = following.filter(
    (u) => !followerSet.has(u.username.toLowerCase())
  )

  // They follow you but you don't follow them back
  const youDontFollow: InstagramUser[] = followers.filter(
    (u) => !followingSet.has(u.username.toLowerCase())
  )

  // Both follow each other
  const mutual: InstagramUser[] = following.filter(
    (u) => followerSet.has(u.username.toLowerCase())
  )

  return { notFollowingBack, youDontFollow, mutual }
}
