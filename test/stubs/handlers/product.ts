import { http, HttpResponse } from "msw";
import type { RequestHandler } from "msw";

import productBallData from '../payloads/productBall.json';
 
const handlers: RequestHandler[] = [
  http.get('/catalogus/Bewegings%20speelgoed/0', () => {
  return HttpResponse.json(productBallData)
  }),
];

export default handlers;