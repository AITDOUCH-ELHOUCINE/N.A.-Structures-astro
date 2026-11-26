import type { PageContent } from "./types";
import { marketAmericanEastPage } from "./market-american-east";
import { marketMountainWestPage } from "./market-mountain-west";
import { marketSouthwestWestPage } from "./market-southwest-west";

export const marketPages: Record<string, PageContent> = {
  "american-east": marketAmericanEastPage,
  "mountain-west": marketMountainWestPage,
  "southwest-west": marketSouthwestWestPage,
};
