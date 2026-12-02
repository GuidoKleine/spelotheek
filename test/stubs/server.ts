import { setupServer } from 'msw/node'
import * as handlers from './handlers'
import { type RequestHandler } from 'msw'
 
const allHandlers = Object.values(handlers)
.map((module) => module.default)
.reduce((a, b) => [...a, ...b], []) as RequestHandler[]

export const server = setupServer(...allHandlers)