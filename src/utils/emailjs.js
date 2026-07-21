// Create a free account at https://www.emailjs.com, then fill these three values.
// See README.md → "Connecting the contact & booking forms" for the full walkthrough.

export const emailjsConfig = {
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  contactTemplateId: 'YOUR_EMAILJS_CONTACT_TEMPLATE_ID',
  bookingTemplateId: 'YOUR_EMAILJS_BOOKING_TEMPLATE_ID',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY'
}

export const isEmailjsConfigured = () =>
  !Object.values(emailjsConfig).some((v) => v.startsWith('YOUR_'))
