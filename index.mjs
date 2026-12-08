import { readFileSync } from 'node:fs'

const SKILLS = [
  {
    "name": "distilly",
    "description": "Set up the owner profile so a personal agent knows who it works for (first-run setup, \\\"get to know me\\\"), or distill colleague, relationship, or celebrity source material into reusable Person Profiles for agents.",
    "file": "./skills/distilly/SKILL.md"
  }
]

function skillBody(file) {
  return readFileSync(new URL(file, import.meta.url), 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim()
}

export const main = {
  apply(ctx) {
    for (const skill of SKILLS) {
      ctx.skills.register({ name: skill.name, description: skill.description, body: skillBody(skill.file) })
    }
  },
}
