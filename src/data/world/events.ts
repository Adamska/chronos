import type { WorldEvent } from "@/types/world";
import { events1 } from "./events1";
import { events2 } from "./events2";
import { events3 } from "./events3";
import { events4 } from "./events4";
import { events5 } from "./events5";
import { events6 } from "./events6";
import { events7 } from "./events7";
import { events8 } from "./events8";
import { events9 } from "./events9";
import { events10 } from "./events10";
import { events11 } from "./events11";
import { events12 } from "./events12";
import { events13 } from "./events13";
import { events14 } from "./events14";
import { events15 } from "./events15";
import { events16 } from "./events16";
import { events17 } from "./events17";
import { events18 } from "./events18";
import { events19 } from "./events19";
import { events20 } from "./events20";
import { events21 } from "./events21";
import { events22 } from "./events22";
import { events23 } from "./events23";
import { events24 } from "./events24";
import { events25 } from "./events25";

export const WORLD_EVENTS: readonly WorldEvent[] = [
  ...events1,
  ...events2,
  ...events3,
  ...events4,
  ...events5,
  ...events6,
  ...events7,
  ...events8,
  ...events9,
  ...events10,
  ...events11,
  ...events12,
  ...events13,
  ...events14,
  ...events15,
  ...events16,
  ...events17,
  ...events18,
  ...events19,
  ...events20,
  ...events21,
  ...events22,
  ...events23,
  ...events24,
  ...events25,
].sort((a, b) => a.year - b.year);
