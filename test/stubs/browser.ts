/* eslint-disable @typescript-eslint/no-explicit-any */
import { setupWorker } from 'msw/browser';
import * as handlers from './handlers';
import type { RequestHandler } from 'msw';

const reduced = Object.keys(handlers).reduce<any>((acc, key) => {
  return [...acc, ...(handlers as any)[key].default];
}, []) as unknown as RequestHandler[];
 
export const worker = setupWorker(...reduced)