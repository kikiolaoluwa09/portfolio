import { BufferGeometry, Group } from 'three'
import { dressAstronaut } from './astronautOutfit'
import { buildArm, buildLeg, joint } from './parts'
import { dressPilot } from './pilotOutfit'

const OUTFITS = { astronaut: dressAstronaut, pilot: dressPilot }

/**
 * A character as a tree of joints, built from primitives so there is no model file to download.
 * `root` places it, `spinner` turns it during tricks and `body` leans; `stage.js` drives every
 * joint. Both characters share the same joints, so poses and tricks work for either. The outfit
 * adds the looks and an `animate(value, elapsed, isStill)` for its own moving pieces.
 *
 * @param {'astronaut' | 'pilot'} character
 */
export function createCharacterModel(character) {
  const root = new Group()
  const spinner = joint(root, 0, 0, 0)
  const body = joint(spinner, 0, 0, 0)
  const head = joint(body, 0, 0.6, 0)
  const { materials, armMaterials, legMaterials, animate } = OUTFITS[character](body, head)

  const rig = {
    root,
    spinner,
    body,
    head,
    left: { ...buildArm(body, -1, armMaterials), ...buildLeg(body, -1, legMaterials) },
    right: { ...buildArm(body, 1, armMaterials), ...buildLeg(body, 1, legMaterials) },
    animate,
  }

  const dispose = () => {
    root.traverse(({ geometry }) => {
      if (geometry instanceof BufferGeometry) geometry.dispose()
    })
    for (const material of Object.values(materials)) material.dispose()
  }
  return { rig, dispose }
}
