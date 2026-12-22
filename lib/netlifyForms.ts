/**
 * Submit a form to Netlify Forms.
 *
 * Forms are registered in public/__forms.html (Netlify only detects forms in
 * static HTML at deploy time). Field names sent here must match that file.
 *
 * Throws on failure so callers can show an error instead of a false success.
 * Note: Netlify only accepts submissions on a deployed site (or `netlify dev`);
 * under plain `next dev` the POST will fail.
 */
export type NetlifyFormName = 'problem' | 'contact'

export async function submitNetlifyForm(
  formName: NetlifyFormName,
  fields: Record<string, string>,
  botField = ''
): Promise<void> {
  const body = new URLSearchParams({
    'form-name': formName,
    'bot-field': botField,
    ...fields,
  })

  const res = await fetch('/__forms.html', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })

  if (!res.ok) {
    throw new Error(`Form submission failed (${res.status})`)
  }
}
