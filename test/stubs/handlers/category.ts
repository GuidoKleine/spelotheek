import { http, HttpResponse } from "msw";
import type { RequestHandler } from "msw";

import categoryData from '../payloads/BewegingsSpeelgoedProductsData.json';
 
const handlers: RequestHandler[] = [
  http.get('/catalogus/0%7D', () => {
  return HttpResponse.json(categoryData)
  }),
];

export default handlers;