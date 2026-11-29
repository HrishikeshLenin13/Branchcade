import { afterEach, expect, it } from 'vitest'
import { parseImport } from '../src/storage/import-export'
import { clearModelCache, colorAhead, observe, runModel } from '../src/learning/mental-models'
import { NO_MISCONCEPTION } from '../src/learning/taxonomy'
import { makeWorld } from '../src/engine/world'
import { initialRobot } from '../src/engine/robot'
import { thresholdProgram } from '../src/missions/catalog'

afterEach(clearModelCache)

it('MQ-01 rejects non-JSON imports with a clear message', () => {
  expect(() => parseImport('{')).toThrow(/not valid JSON/)
})

it('MQ-02 colorAhead does not mutate the authored floor-zone priority order', () => {
  const world = makeWorld()
  const before = world.floorZones.map((zone) => zone.priority)
  colorAhead(world, initialRobot(world))
  expect(world.floorZones.map((zone) => zone.priority)).toEqual(before)
})

it('MQ-03 reusing a caller label cannot return another scenario after a content change', () => {
  const key = 'maintenance-quality-batch'
  expect(
    observe('first-action', runModel(key, makeWorld(24), thresholdProgram(), NO_MISCONCEPTION)),
  ).toBe('move')
  expect(
    observe('first-action', runModel(key, makeWorld(12), thresholdProgram(), NO_MISCONCEPTION)),
  ).toBe('stop')
})
