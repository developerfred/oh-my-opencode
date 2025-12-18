# GEMINI.md

This document describes the use of agents within the **Oh My Opencode** project. The primary focus is on automating software engineering tasks through intelligent agents.

## OmO GitHub Agent

A key agent developed in this project is the **OmO GitHub Agent**. Its purpose is to automate the creation of Pull Requests (PRs) directly from comments on GitHub issues. This is achieved through a mention and specific commands, allowing users to request PR creation without leaving the GitHub workflow.

**Key Features:**

*   **PR Creation from Comments:** Detects mentions and commands like `@om-bot create-pr <source-branch> <target-branch> "<PR title>"`.
*   **Automated Feedback:** Provides feedback on the success or failure of PR creation directly in the original comment.
*   **GitHub Actions Integration:** Utilizes CI/CD to ensure the agent's quality and deployment.

## Architecture and Technologies

The OmO GitHub Agent is built using **Bun** as the runtime and package manager, leveraging:

*   **Probot:** A framework for building GitHub Apps.
*   **Octokit:** For interacting with the GitHub API.
*   **Express:** For creating a web server that receives webhooks.
*   **TypeScript:** To ensure type safety and facilitate development.

## Next Steps

*   Configure the agent's development and production environment.
*   Implement automated tests to ensure agent robustness.
*   Expand functionality to support other automation types and agents.