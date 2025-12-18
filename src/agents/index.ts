import type { AgentConfig } from "@opencode-ai/sdk"
import { sisyphusAgent } from "./sisyphus"
import { oracleAgent } from "./oracle"
import { librarianAgent } from "./librarian"
import { exploreAgent } from "./explore"
import { frontendUiUxEngineerAgent } from "./frontend-ui-ux-engineer"
import { documentWriterAgent } from "./document-writer"
import { multimodalLookerAgent } from "./multimodal-looker"
import { githubPrReviewerAgent } from "./github-pr-reviewer"
import { githubIssueManagerAgent } from "./github-issue-manager"
import { githubReleaseManagerAgent } from "./github-release-manager"

export const builtinAgents: Record<string, AgentConfig> = {
  Sisyphus: sisyphusAgent,
  oracle: oracleAgent,
  librarian: librarianAgent,
  explore: exploreAgent,
  "frontend-ui-ux-engineer": frontendUiUxEngineerAgent,
  "document-writer": documentWriterAgent,
  "multimodal-looker": multimodalLookerAgent,
  "github-pr-reviewer": githubPrReviewerAgent,
  "github-issue-manager": githubIssueManagerAgent,
  "github-release-manager": githubReleaseManagerAgent,
}

export * from "./types"
export { createBuiltinAgents } from "./utils"
