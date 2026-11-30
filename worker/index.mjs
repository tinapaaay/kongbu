import { DurableObject } from 'cloudflare:workers'
import { handleTutorRequest, PersonalBudget } from './handler.mjs'

export class TutorBudget extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.budget = new PersonalBudget(ctx)
  }
  fetch(request) { return this.budget.fetch(request) }
}

export default { fetch: (request, env) => handleTutorRequest(request, env) }
