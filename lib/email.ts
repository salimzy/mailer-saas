import {
  injectOpenTracking,
  injectClickTracking,
} from "@/lib/tracking"

export async function sendCampaignEmails(campaign: any) {
  let html = campaign.html

  html = injectClickTracking(html, campaign.id)
  html = injectOpenTracking(html, campaign.id)

  // Send with Resend / SendGrid
}
