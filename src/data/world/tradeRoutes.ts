import type { TradeRoute } from "@/types/world";
import { routes1 } from "./tradeRoutes1";
import { routes2 } from "./tradeRoutes2";
import { routes3 } from "./tradeRoutes3";
import { routes4 } from "./tradeRoutes4";
import { routes5 } from "./tradeRoutes5";

export const TRADE_ROUTES: readonly TradeRoute[] = [...routes1, ...routes2, ...routes3, ...routes4, ...routes5];
