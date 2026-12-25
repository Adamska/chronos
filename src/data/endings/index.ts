import { antiquityEndings } from "@/data/endings/antiquity";
import { earlyModernEndings } from "@/data/endings/earlyModern";
import { medievalEndings } from "@/data/endings/medieval";
import { modernEndings } from "@/data/endings/modern";
import { regionalEndings } from "@/data/endings/regional";
import type { Ending } from "@/data/endings/types";

export const ENDINGS: Readonly<Record<string, Ending>> = { ...antiquityEndings, ...medievalEndings, ...earlyModernEndings, ...modernEndings, ...regionalEndings };
