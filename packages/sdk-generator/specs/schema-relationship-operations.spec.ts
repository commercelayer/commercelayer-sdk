import { describe, expect, test } from 'vitest'
import apiSchema from '../src/schema'

const FIXTURE = 'test/fixtures/public/polymorphic.json'

describe('Relationship operations on polymorphic relationships', () => {
  const operations = apiSchema.parse(FIXTURE).resources.containers?.operations

  test('STI relationship listing its children answers with the parent type', () => {
    expect(operations?.sti_enum_rel?.path).toBe('/containers/{containerId}/sti_enum_rel')
    expect(operations?.sti_enum_rel?.responseType).toBe('StiParent')
    expect(operations?.sti_enum_rel?.relationship?.type).toBe('sti_parents')
    expect(operations?.sti_enum_rel?.relationship?.oneOf).toBeUndefined()
  })

  test('STI relationship without an enum answers with the parent type', () => {
    expect(operations?.sti_rel?.responseType).toBe('StiParent')
  })

  test('polymorphic relationship with a single concrete target answers with that type', () => {
    expect(operations?.concrete_rel?.responseType).toBe('TargetOne')
  })

  test('relationship listing targets with no common parent answers with the union type of its targets', () => {
    expect(operations?.union_rel?.path).toBe('/containers/{containerId}/union_rel')
    expect(operations?.union_rel?.responseType).toBe('ContainerUnionRel')
    expect(operations?.union_rel?.relationship?.oneOf).toEqual(['TargetOne', 'TargetTwo'])
  })
})
