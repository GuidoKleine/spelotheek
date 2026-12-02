import { http, HttpResponse } from "msw";
import type { RequestHandler } from "msw";

import catalogusData from '../payloads/catalogusData.json';
 
const handlers: RequestHandler[] = [
  http.get('/catalogus', () => {
  return HttpResponse.json(catalogusData)
  }),
];

export default handlers;