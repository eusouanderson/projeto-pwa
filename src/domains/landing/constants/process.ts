import { processSchema } from '../schemas/content.schema'

export const processSteps = processSchema.parse([
  {
    title: 'Discover',
    description: 'We map goals, constraints and users to find the shape of the real problem.',
  },
  {
    title: 'Architect',
    description: 'Domains, contracts and design tokens are defined before a component is built.',
  },
  {
    title: 'Craft',
    description: 'Small, cohesive components assembled with obsessive attention to detail.',
  },
  {
    title: 'Refine',
    description: 'Performance, accessibility and motion are measured, tuned and verified.',
  },
  {
    title: 'Evolve',
    description: 'Automated delivery and observability keep the product improving after launch.',
  },
])
