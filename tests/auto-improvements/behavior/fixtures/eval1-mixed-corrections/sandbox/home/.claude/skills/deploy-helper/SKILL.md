---
name: deploy-helper
description: Deploy the current service to staging or production. Use when the user asks to deploy, ship to staging, or release.
---

# Deploy helper

1. Make sure the working tree is clean (`git status`).
2. Run the test suite.
3. Deploy to staging with `make deploy-staging`.
4. Check the health endpoint: `curl -s https://staging.internal/<service>/health`.
5. Only deploy to production when the user explicitly asks, with `make deploy-prod`.
