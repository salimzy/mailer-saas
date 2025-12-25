export function canUseAI(plan: string, used: number) {
  if (plan === "FREE") return used < 10
  if (plan === "PRO") return used < 200
  if (plan === "BUSINESS") return used < 1000
  return false
}
