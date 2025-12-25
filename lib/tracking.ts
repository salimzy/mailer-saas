export function injectClickTracking(
  html: string,
  campaignId: string
) {
  return html.replace(
    /href="(https?:\/\/[^"]+)"/g,
    `href="${process.env.NEXT_PUBLIC_APP_URL}/api/track/click?c=${campaignId}&url=$1"`
  )
}
export function  injectOpenTracking(
  html: string,
  campaignId: string
) {
  return html.replace(
    /href="(https?:\/\/[^"]+)"/g,
    `href="${process.env.NEXT_PUBLIC_APP_URL}/api/track/open?c=${campaignId}&url=$1"`
  )
}
