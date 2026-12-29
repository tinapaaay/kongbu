/*
  Smart Review saves each question it asks as its own one-question concept review, so an answer is safe the moment
  it is given and the existing mistake, progress and sync rules apply without a new kind of saved data.
  The id says where it came from, so a review across chapters isn't mistaken for quizzes the learner took.
*/
const PREFIX = 'smart-review:'

export function smartReviewSessionId(reviewId: string, questionId: string): string {
  return `${PREFIX}${reviewId}:${questionId}`
}

export function isSmartReview(session: { id: string }): boolean {
  return session.id.startsWith(PREFIX)
}
