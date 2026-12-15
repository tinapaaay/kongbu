import { describe, expect, it } from 'vitest'
import { emptyLearnerData, learnerDataSchema } from '../domain/learnerData'
import { CURRENT_SCHEMA_VERSION, migrate } from './migrations'

/**
 * A tripwire for saved-data changes (docs/ADR-004-saved-data-versions.md).
 * If this fails after you changed the saved-data version, work through the ADR's checklist, then update KNOWN_VERSION.
 */
const KNOWN_VERSION = 10

const dataTests = import.meta.glob<string>('./data.test.ts', { query: '?raw', import: 'default', eager: true })['./data.test.ts']

describe('saved-data version', () => {
  it('changes only together with the checklist in ADR-004', () => {
    expect(
      CURRENT_SCHEMA_VERSION,
      'The saved-data version changed. Follow docs/ADR-004-saved-data-versions.md, then update KNOWN_VERSION here.',
    ).toBe(KNOWN_VERSION)
  })

  it('is the same in the migrations, the schema and new learners', () => {
    expect(emptyLearnerData().schemaVersion).toBe(CURRENT_SCHEMA_VERSION)
    expect(learnerDataSchema.shape.schemaVersion.value).toBe(CURRENT_SCHEMA_VERSION)
  })

  it('has an upgrade step from every earlier version', () => {
    for (let version = 1; version < CURRENT_SCHEMA_VERSION; version++) {
      const result = migrate({ schemaVersion: version })
      expect(result, `No upgrade step from version ${version}`).toMatchObject({ ok: true })
    }
  })

  it('has a test for the latest upgrade step, starting from older data', () => {
    const title = `version ${CURRENT_SCHEMA_VERSION - 1} → ${CURRENT_SCHEMA_VERSION}`
    expect(dataTests, `Add a test named "${title} …" in src/data/data.test.ts`).toContain(`it('${title}`)
  })
})
