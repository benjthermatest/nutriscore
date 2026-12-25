import { route } from "../../server/api.js";

export function GET(request) {
  return route(request);
}
