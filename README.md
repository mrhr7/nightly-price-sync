# nightly-price-sync

A small demo: when the nightly GitHub Actions workflow fails, Claude reads the log, fixes the cause,
adds a test and opens a pull request. A person reviews and merges it.

| Workflow | Job |
|---|---|
| [nightly.yml](.github/workflows/nightly.yml) | Imports the supplier's price list every night |
| [ci.yml](.github/workflows/ci.yml) | Runs the tests on every pull request |
| [heal.yml](.github/workflows/heal.yml) | Runs only when the nightly workflow fails, and calls Claude |

## Use it in your own repository

1. Install the [Claude GitHub app](https://github.com/apps/claude) on the repository.
2. Run `claude setup-token` (Claude Pro or Max) and save the token as a repository secret named
   `CLAUDE_CODE_OAUTH_TOKEN`. For a team, use an API key instead: save it as `ANTHROPIC_API_KEY` and pass it
   as `anthropic_api_key` in `heal.yml`.
3. Copy `heal.yml` and change the workflow name, the commands and the allowed tools.
4. Protect `main`: require a pull request, one approval and the `test` check.

The "supplier" is the `prices.json` file on this repository's `supplier-feed` branch.
