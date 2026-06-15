# content-gate-demo

Isolated demonstration of the **content-gate** — a composite GitHub Action backed by
the `@ariada-org/content-policy` package — running on pull requests.

The gate evaluates the text files a pull request changes against composable
rule-pack profiles per publish surface, and **fails the check** when content
matches a forbidden-content rule (a secret pattern, an internal filesystem path,
or a commercial cross-promotion link on an open-source surface).

## How the demonstration works

1. The `content-gate` workflow (`.github/workflows/content-gate.yml`) triggers on
   every pull request to `main`.
2. It computes the changed text files, then runs the composite action in
   `packages/ariada-content-policy/action.yml`.
3. The action builds the package and runs its command-line gate over those files.
4. A clean file passes the check; a file carrying a forbidden pattern fails it.

The package's own detection packs and test fixtures are excluded from the scan —
they legitimately carry the forbidden literals as the gate's own signatures and
test oracle, so the detector must not flag itself.

## Layout

```
packages/ariada-content-policy/   the content-policy engine + the composite action
.github/workflows/content-gate.yml  the pull-request workflow
docs/                              sample content the demonstration pull requests touch
```
