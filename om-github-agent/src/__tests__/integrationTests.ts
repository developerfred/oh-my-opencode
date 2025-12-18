// om-github-agent/src/__tests__/integrationTests.ts

import { mockOctokit, mockContext } from './mockContext'; 
import { handleIssueCommentCreated } from '../index'; // Import the exported handler

describe('OmO GitHub Agent - Integration Tests', () => {
  let mockOctokitInstance: any;

  beforeEach(() => {
    jest.clearAllMocks();

    // Re-initialize mockOctokit with fresh mock functions
    mockOctokitInstance = {
      rest: {
        issues: {
          createComment: jest.fn(),
        },
        pulls: {
          create: jest.fn(),
        },
        repos: {
          getBranch: jest.fn(),
        },
      },
    };

    // Mock the context with the fresh mockOctokitInstance
    mockContext.octokit = mockOctokitInstance;

    // Mock process.env.APP_NAME (important for consistent bot mention)
    process.env.APP_NAME = 'om-bot';
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should successfully create a PR from a valid comment command', async () => {
    const mockPayload = {
      ...mockContext.payload,
      comment: {
        body: '@om-bot create-pr feature/dev main "Refactor component"',
        user: { login: 'test-user' },
      },
      issue: { number: 456 },
      repository: { name: 'test-agent-repo', owner: { login: 'test-org' } },
    };

    const integrationContext = { ...mockContext, payload: mockPayload };

    mockOctokitInstance.rest.repos.getBranch.mockResolvedValue({});
    mockOctokitInstance.rest.pulls.create.mockResolvedValue({
      data: { html_url: 'https://github.com/test-org/test-agent-repo/pull/10' },
    });

    await handleIssueCommentCreated(integrationContext);

    expect(mockOctokitInstance.rest.repos.getBranch).toHaveBeenCalledWith({ owner: 'test-org', repo: 'test-agent-repo', branch: 'feature/dev' });
    expect(mockOctokitInstance.rest.pulls.create).toHaveBeenCalledWith({
      owner: 'test-org',
      repo: 'test-agent-repo',
      title: 'Refactor component',
      head: 'feature/dev',
      base: 'main',
      body: 'Pull request created by @test-user via om-bot.',
    });
    expect(mockOctokitInstance.rest.issues.createComment).toHaveBeenCalledWith({
      owner: 'test-org',
      repo: 'test-agent-repo',
      issue_number: 456,
      body: 'Successfully created pull request: https://github.com/test-org/test-agent-repo/pull/10',
    });
  });

  it('should handle invalid command format and comment back', async () => {
    const mockPayload = {
      ...mockContext.payload,
      comment: {
        body: '@om-bot create-pr', 
        user: { login: 'test-user' },
      },
      issue: { number: 789 },
      repository: { name: 'test-agent-repo', owner: { login: 'test-org' } },
    };

    const integrationContext = { ...mockContext, payload: mockPayload };

    await handleIssueCommentCreated(integrationContext);

    expect(mockOctokitInstance.rest.issues.createComment).toHaveBeenCalledWith({
      owner: 'test-org',
      repo: 'test-agent-repo',
      issue_number: 789,
      body: expect.stringContaining('Invalid command format. Please use: @om-bot create-pr'),
    });
    expect(mockOctokitInstance.rest.repos.getBranch).not.toHaveBeenCalled();
    expect(mockOctokitInstance.rest.pulls.create).not.toHaveBeenCalled();
  });

  it('should handle PR creation failure (e.g., branch not found) and comment back', async () => {
    const mockPayload = {
      ...mockContext.payload,
      comment: {
        body: '@om-bot create-pr non-existent-branch main "Test failure"',
        user: { login: 'test-user' },
      },
      issue: { number: 101 },
      repository: { name: 'test-agent-repo', owner: { login: 'test-org' } },
    };

    const integrationContext = { ...mockContext, payload: mockPayload };

    const branchNotFoundError = new Error('Branch not found');
    // @ts-ignore 
    branchNotFoundError.status = 404;
    mockOctokitInstance.rest.repos.getBranch.mockRejectedValue(branchNotFoundError);

    await handleIssueCommentCreated(integrationContext);

    expect(mockOctokitInstance.rest.repos.getBranch).toHaveBeenCalledWith({ owner: 'test-org', repo: 'test-agent-repo', branch: 'non-existent-branch' });
    expect(mockOctokitInstance.rest.pulls.create).not.toHaveBeenCalled();
    expect(mockOctokitInstance.rest.issues.createComment).toHaveBeenCalledWith({
      owner: 'test-org',
      repo: 'test-agent-repo',
      issue_number: 101,
      body: expect.stringContaining('Failed to create pull request. Error: Branch not found. One or more branches were not found.'),
    });
  });
});