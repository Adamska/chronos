import { eventsFr1 } from "./events1";
import { eventsFr2 } from "./events2";
import { eventsFr3 } from "./events3";
import { eventsFr4 } from "./events4";
import { eventsFr5 } from "./events5";
import { eventsFr6 } from "./events6";
import { eventsFr7 } from "./events7";
import { eventsFr8 } from "./events8";
import { eventsFr9 } from "./events9";
import { eventsFr10 } from "./events10";
import { eventsFr11 } from "./events11";
import { eventsFr12 } from "./events12";
import { routesFr } from "./routes";
import { routesFr2 } from "./routes2";
import { routesFr3 } from "./routes3";

export const WORLD_EVENTS_FR: Readonly<
  Record<string, { readonly title: string; readonly place: string; readonly summary: string }>
> = {
  ...eventsFr1,
  ...eventsFr2,
  ...eventsFr3,
  ...eventsFr4,
  ...eventsFr5,
  ...eventsFr6,
  ...eventsFr7,
  ...eventsFr8,
  ...eventsFr9,
  ...eventsFr10,
  ...eventsFr11,
  ...eventsFr12,
};

export const TRADE_ROUTES_FR: Readonly<
  Record<string, { readonly name: string; readonly goods: readonly string[]; readonly summary: string }>
> = { ...routesFr, ...routesFr2, ...routesFr3 };
