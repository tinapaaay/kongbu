import { tutorReplySchema, type TutorReply, type TutorRequest } from '../domain/tutor'

const endpoint = import.meta.env.VITE_TUTOR_API_URL || `${import.meta.env.BASE_URL}api/tutor`

export async function requestTutor(request: TutorRequest, signal: AbortSignal, accessCode = '', requestId: string = crypto.randomUUID()): Promise<TutorReply> {
  let response: Response
  try {
    response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': requestId, ...(accessCode.trim() ? { Authorization: `Bearer ${accessCode.trim()}` } : {}) }, body: JSON.stringify(request), signal })
  } catch (error) {
    if (signal.aborted) throw error
    throw new Error('The tutor is not reachable. Check your connection and try again. Your reply is still here.')
  }
  const data: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const message = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string' ? data.error : 'The tutor is unavailable. Start the local backend and check its private API configuration.'
    throw new Error(message)
  }
  const parsed = tutorReplySchema.safeParse(data)
  if (!parsed.success) throw new Error('The tutor returned an invalid answer. Please try again.')
  return parsed.data
}
