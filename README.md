# QACareerAcceleratorAsifa

## Playwright vs. `@playwright/test`

Playwright - Core Library
    It provides API's to support UI automation such as open browsers, pages and interact with elements
    used for web scraping and integrating with Test runners like mocha or Jest

@playwright/test - Test Runner
    Full E2E testing framework built on top of core library
    Includes everything in playwrighht + built-in test runner, assertions, parallel execution, fixtures, retry HTML reporting
    
npx playwright install
npx playwright test

page fixture - Built-in fixture
    'page' per test can be used for navigation and assertions
    no extra setup needed

browserContext - Session container
    stores cookies, storage and cache

freshContextIsolation - new Context
    fresh context starts with isolated state.
    browser.newContext() -> Empty isolated session; does not share the state with built-in page fixture
