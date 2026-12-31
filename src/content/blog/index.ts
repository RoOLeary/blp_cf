import { handsDirty } from "./keeping-my-hands-dirty";
import { lessState } from "./musings-on-state-management";
import { baghail } from "./baghail";
import { flowpilot } from "./a-simple-example-with-flowpilot";
import { gatekeeper } from "./building-agents-that-know-their-limits";
import { cogar } from "./can-you-explain-this-gap-on-your-cv";
import { comhdhail } from "./comhdhail-agus-cisean";
import { forceMultiplied } from "./engineering-leadership-force-multiplied-developer";
import { scope } from "./everything-is-within-scope";
import { mnemonics } from "./five-mnemonics-to-mneumember";
import { scopeStudio } from "./introducing-scope-studio";
import { costOfIntelligence } from "./managing-the-cost-of-intelligence";
import { mobileDemos } from "./mobile-scaffold-and-cultur27";
import { microfrontends } from "./microfrontends-in-the-age-of-agentic-engineering";
import { fada } from "./my-name-is-not-a-technical-limitation";
import { sumOfParts } from "./the-product-is-the-sum-of-its-parts";
import { infra } from "./we-have-infra-at-home";
import type { Post } from "./types";

export type { Post } from "./types";

const allPosts: Post[] = [handsDirty, lessState, comhdhail, mobileDemos, fada, microfrontends, forceMultiplied, baghail, scopeStudio, cogar, mnemonics, costOfIntelligence, sumOfParts, infra, flowpilot, gatekeeper, scope];

export const posts: Post[] = allPosts.filter((post) => !post.draft);

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
