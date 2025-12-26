# Contributing to Nouns Monorepo

Thank you for your interest in contributing to Nouns DAO! This document provides guidelines and instructions for contributing to this monorepo.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Message Convention](#commit-message-convention)

## Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please be respectful and constructive in all interactions.

## Getting Started

### Prerequisites

- Node.js v16.x or higher
- Yarn package manager
- Git

### Initial Setup

1. **Fork and clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/nouns-monorepo.git
cd nouns-monorepo
```

2. **Install dependencies**

```bash
yarn install
```

3. **Build all packages**

```bash
yarn build
```

4. **Run tests**

```bash
yarn test
```

## Development Workflow

### Working on a Package

Each package in the monorepo can be developed independently:

```bash
cd packages/[package-name]
yarn test        # Run tests
yarn build       # Build package
```

### Running the Web App Locally

```bash
cd packages/nouns-webapp
yarn start
```

### Running Contract Tests

```bash
cd packages/nouns-contracts
yarn test
```

## Pull Request Process

1. **Create a feature branch**

```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes**
   - Write clean, readable code
   - Add tests for new functionality
   - Update documentation as needed

3. **Test your changes**

```bash
yarn test
yarn lint
```

4. **Commit your changes** (see Commit Message Convention below)

5. **Push to your fork**

```bash
git push origin feature/your-feature-name
```

6. **Create a Pull Request**
   - Provide a clear description of changes
   - Reference any related issues
   - Ensure CI/CD checks pass

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Enable strict type checking
- Avoid using `any` type
- Document public APIs with JSDoc comments

### React Components

- Use functional components with hooks
- Implement proper prop typing
- Add accessibility attributes (ARIA labels, roles)
- Write unit tests for components

### Smart Contracts

- Follow Solidity style guide
- Add NatSpec documentation
- Write comprehensive tests
- Consider gas optimization

## Testing Guidelines

### Unit Tests

- Test individual components and functions
- Mock external dependencies
- Aim for >80% code coverage

### Integration Tests

- Test interactions between components
- Verify end-to-end workflows

### Contract Tests

- Test all contract functions
- Include edge cases and failure scenarios
- Verify events are emitted correctly

## Commit Message Convention

We use conventional commits for clear and structured commit history:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code formatting (no functional changes)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks
- **ci**: CI/CD changes

### Examples

```
feat(webapp): add dark mode toggle

Implements user preference for dark/light theme with persistent storage.

Closes #123
```

```
fix(contracts): resolve auction settlement issue

Fixed edge case where auction could be settled multiple times.
```

```
test(sdk): add unit tests for image encoding
```

## Package-Specific Guidelines

### nouns-contracts

- Test with Hardhat and Foundry
- Document gas costs for major functions
- Follow OpenZeppelin patterns

### nouns-webapp

- Follow React best practices
- Ensure mobile responsiveness
- Implement i18n for all user-facing text
- Add loading states and error boundaries

### nouns-sdk

- Maintain backward compatibility
- Document all public APIs
- Provide usage examples

### nouns-subgraph

- Test queries thoroughly
- Document entity relationships
- Optimize for query performance

## Questions?

If you have questions or need help:

- Open an issue for discussion
- Join the Nouns DAO Discord
- Review existing PRs and issues

Thank you for contributing to Nouns DAO! 🐧
