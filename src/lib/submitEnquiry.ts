export type EnquirySubmission = {
  source: 'contact-page' | 'contact-me' | 'team-profile'
  name: string
  email: string
  message: string
  website?: string
  company?: string
  interests?: string[]
  budget?: string
  exactBudget?: string
  timeline?: string
  teamMember?: string
  fax?: string
}

export async function submitEnquiry(data: EnquirySubmission) {
  const response = await fetch('/api/enquiry-submissions', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(data),
  })
  const result = await response.json().catch(() => ({})) as { error?: string; emailSent?: boolean }
  if (!response.ok) throw new Error(result.error || 'We could not send your message. Please try again.')
  return { emailSent: result.emailSent === true }
}
