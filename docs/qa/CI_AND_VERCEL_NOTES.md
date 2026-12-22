# CI/CD, Branch Protection & Vercel Project Consolidation Notes

**Repository:** `Slimhero619/SlimzESolutions`  
**Branch:** `fix/production-readiness`  
**Audit / Investigation Date:** December 21, 2026  
**Related Backlog Items:** `ARCH-01`, `ARCH-02` (see [`REMEDIATION_BACKLOG.md`](REMEDIATION_BACKLOG.md))

---

## 1. GitHub Actions CI Workflow (`.github/workflows/ci.yml`)

A new CI workflow has been added at [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) to address `ARCH-01`.

### Configuration Summary

| Setting | Value | Rationale |
|---|---|---|
| **Triggers** | `push` (`main`, `fix/**`), `pull_request` (`main`) | Runs on protected branch, remediation branches, and PRs targeting `main` |
| **Permissions** | `contents: read` | Principle of least privilege; workflow only reads repository contents |
| **Concurrency** | `${{ github.workflow }}-${{ github.ref }}`, `cancel-in-progress: true` | Cancels stale in-progress runs on the same ref to save runner minutes |
| **Runner / Timeout** | `ubuntu-latest`, `timeout-minutes: 10` | Fast standard runner with bounded execution time |
| **Working Directory** | `slimzz-ses-site` (`defaults.run.working-directory`) | Matches the Vite/React app root inside the monorepo |
| **Node.js Version** | `'22'` with `cache: 'npm'`, `cache-dependency-path: slimzz-ses-site/package-lock.json` | Current LTS aligned with toolchain and cached npm downloads |

### Workflow Steps (`build-and-check` / *"Build, Lint & Type Check"*)

1. **Checkout repository** — `actions/checkout@v4`
2. **Setup Node.js 22** — `actions/setup-node@v4` with npm cache pointed at `slimzz-ses-site/package-lock.json`
3. **Install dependencies** — `npm ci`
4. **Lint** — `npm run lint` (`eslint .`)
5. **Type check** — `npx tsc --noEmit -p tsconfig.app.json && npx tsc --noEmit -p tsconfig.node.json`
6. **Build** — `npm run build` (`tsc -b && vite build`)
7. **Run automated tests (if present)** — Checks if `slimzz-ses-site/package.json` defines `scripts.test`; if present runs `npm test --if-present`, otherwise emits a GitHub Actions `::notice::` stating that no `test` script exists yet (tracked as `FUNC-02`).
8. **Validate `vercel.json` syntax (if present)** — Parses `slimzz-ses-site/vercel.json` with `node -e "JSON.parse(require('fs').readFileSync('vercel.json', 'utf8'))"` when the file exists; skips cleanly otherwise.

### YAML Validation Result

Validated locally with Ruby `YAML.safe_load` (`python3` in this VM does not have PyYAML installed):
- **Status:** PASS (exit code 0)
- **Top-level keys:** `name`, `on` (parsed as `true` under YAML 1.1), `permissions`, `concurrency`, `jobs`
- **Job name:** `Build, Lint & Type Check`
- **Step count:** 8 steps confirmed in expected order

---

## 2. GitHub Branch Protection Recommendations for `main`

### Current Verified State (Read-Only API Check)

- `GET /repos/Slimhero619/SlimzESolutions/branches/main/protection` → **HTTP 404** (`"Branch not protected"`)
- `GET /repos/Slimhero619/SlimzESolutions/rulesets` → **`[]`** (no repository rulesets)
- `GET /repos/Slimhero619/SlimzESolutions/actions/workflows` → **`total_count: 0`** (no workflows yet on `main`)
- Repository merge settings: `allow_merge_commit: true`, `allow_squash_merge: true`, `allow_rebase_merge: true`, `delete_branch_on_merge: false`

> **Note:** Branch protection was **NOT** modified during this phase. Enable it **after** merging `.github/workflows/ci.yml` to `main` and confirming the first successful workflow run so the status check name appears in GitHub's picker.

### Recommended UI Checklist (GitHub Settings)

Go to **Repository → Settings → Branches → Add branch protection rule** (or **Rules → Rulesets → New branch ruleset**):

- [ ] **Branch name pattern:** `main`
- [ ] **Require a pull request before merging**
  - [ ] Require approvals: `1` (note: for a solo maintainer, leave at `0` or use *Require pull request* without self-approval blocker so you aren't locked out of merging your own PRs)
  - [ ] Dismiss stale pull request approvals when new commits are pushed *(recommended if adding collaborators)*
- [ ] **Require status checks to pass before merging**
  - [ ] Require branches to be up to date before merging
  - [ ] Add required check: **`Build, Lint & Type Check`** *(matches `jobs.build-and-check.name` in `.github/workflows/ci.yml`)*
- [ ] **Require conversation resolution before merging**
- [ ] **Do not allow bypassing the above settings** *(recommended once CI is verified stable; solo maintainers may temporarily leave unchecked for emergency rollbacks)*
- [ ] **Block force pushes** (leave disabled)
- [ ] **Restrict deletions** (leave disabled)
- [ ] *(Optional repository hygiene under Settings → General → Pull Requests):* Enable **Automatically delete head branches** (`delete_branch_on_merge: true`).

### Optional `gh api` Reference Command (**NOT EXECUTED**)

Run this manually only **after** `.github/workflows/ci.yml` has been merged to `main` and run at least once:

```bash
gh api -X PUT repos/Slimhero619/SlimzESolutions/branches/main/protection \
  -H "Accept: application/vnd.github+json" \
  --input - <<'EOF'
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["Build, Lint & Type Check"]
  },
  "enforce_admins": false,
  "required_pull_request_reviews": null,
  "restrictions": null,
  "required_conversation_resolution": true,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
```

---

## 3. Duplicate Vercel Production Projects Investigation (`ARCH-02`)

Read-only inspection was performed against the GitHub REST API (`repos/Slimhero619/SlimzESolutions`, `/environments`, `/deployments`, `/deployments/{id}/statuses`) and live HTTP responses from both Vercel URLs.

### Repository Metadata

- **Full name:** `Slimhero619/SlimzESolutions` (`public`, default branch `main`)
- **Configured GitHub `homepage`:** `https://slimz-e-solutions.vercel.app`
- **Last push (`pushed_at`):** `2026-12-19T17:41:37Z`

### GitHub Environments Discovered (3 Total)

| Environment Name | Created | Last Deployment Status | Notes |
|---|---|---|---|
| `Production` | `2026-06-25T13:42:06Z` | **failure** (`99c2b85`, deploy `5196715476`) | Stale legacy environment from the very first failed Vercel deploy |
| `Production – slimz-e-solutions` | `2026-09-15T13:14:41Z` | **success** (`f5e94f5`, deploy `8691184708`) | Active primary project matching repo `homepage` |
| `Production – slimz-e-solutions-as3t` | `2026-06-25T14:11:16Z` | **success** (`f5e94f5`, deploy `8691201098`) | Active duplicate project created 29 min after the initial failure |

### Live HTTP Comparison Table

| Attribute | `slimz-e-solutions.vercel.app` (Recommended Primary) | `slimz-e-solutions-as3t.vercel.app` (Duplicate) |
|---|---|---|
| **GitHub Repo `homepage`** | **Yes** (`https://slimz-e-solutions.vercel.app`) | No |
| **HTTP Status** | `HTTP/2 200` | `HTTP/2 200` |
| **Content-Length** | `801` bytes | `801` bytes |
| **ETag** | `"8e5bf801f9bf2b72749ed4aaafa49b77"` | `"8e5bf801f9bf2b72749ed4aaafa49b77"` |
| **Body SHA-256** | `1e88e2cbb4c6ba15b305ec0d1597045bf59d9613187a47828b125ec25ed149bc` | `1e88e2cbb4c6ba15b305ec0d1597045bf59d9613187a47828b125ec25ed149bc` |
| **Last-Modified (UTC)** | `Mon, 21 Dec 2026 13:05:57 GMT` | `Mon, 21 Dec 2026 13:06:07 GMT` |
| **Cache-Control** | `public, max-age=0, must-revalidate` | `public, max-age=0, must-revalidate` |
| **Strict-Transport-Security** | `max-age=63072000; includeSubDomains; preload` | `max-age=63072000; includeSubDomains; preload` |
| **Access-Control-Allow-Origin** | `*` *(to be tightened via `vercel.json`)* | `*` |
| **Latest Commit Deployed** | `f5e94f5` (`2026-12-19T17:41:49Z`) | `f5e94f5` (`2026-12-19T17:43:06Z`) |
| **Latest Deployment URL** | `https://slimz-e-solutions-90kxp6j92-slimzz-enterprise-solutions.vercel.app` | `https://slimz-e-solutions-as3t-hgfvbm2x6-slimzz-enterprise-solutions.vercel.app` |
| **URL Cleanliness** | Clean, brand-aligned slug | Random collision suffix (`-as3t`) |
| **Total Recent Deployments (GitHub API)** | 5 (`ee86d4a` → `f5e94f5`) + 1 earlier failed `Production` (`99c2b85`) | 6 (`99c2b85` → `f5e94f5`) |

### Root Cause Summary

On **June 25, 2026**, the initial deployment of `slimz-e-solutions` (`99c2b85`) failed (`dpl_9rg5eeRsToh1SRb7j3FjdAR9JMm9`). Twenty-nine minutes later, a second Vercel project was created/linked from the same repository; because the name `slimz-e-solutions` already existed in the team scope, Vercel appended the collision suffix `-as3t` (`slimz-e-solutions-as3t`). On **September 15, 2026**, the original `slimz-e-solutions` project began succeeding again (`ee86d4a`), and since then **every push to `main` builds and deploys both projects in duplicate**, serving byte-identical HTML at two public URLs (SEO duplicate-content risk + double build minutes).

### Recommendation

**Keep `slimz-e-solutions` (`https://slimz-e-solutions.vercel.app/`) as the canonical primary project**, and disconnect/remove `slimz-e-solutions-as3t`:

1. It matches the GitHub repository's configured `homepage` (`https://slimz-e-solutions.vercel.app`).
2. It has the clean, human-readable production URL without the auto-generated `-as3t` collision suffix.
3. Both projects serve byte-identical builds from the exact same `main` commit (`f5e94f5`).

### Manual Cleanup Steps for Repository Owner (**NOT EXECUTED**)

> Perform a quick check in Vercel first to ensure no custom domain or unique environment variables are attached exclusively to `slimz-e-solutions-as3t`.

1. **In the Vercel Dashboard (`slimzz-enterprise-solutions` team):**
   - Open project **`slimz-e-solutions`** → **Settings → Domains** and confirm any custom domain (if used) and `slimz-e-solutions.vercel.app` are attached here.
   - Open project **`slimz-e-solutions`** → **Settings → Environment Variables** and confirm no needed variables are missing compared to the `-as3t` project.
   - Open project **`slimz-e-solutions-as3t`** → **Settings → Git** → click **Disconnect** (stops duplicate builds on every push).
   - Once confirmed no traffic, custom domain, or bookmarks depend on `slimz-e-solutions-as3t.vercel.app`, either:
     - **Option A (Preferred):** Delete project **`slimz-e-solutions-as3t`** under **Settings → General → Delete Project** (eliminates the duplicate public URL completely), or
     - **Option B (If external links exist):** Keep it disconnected and configure a `301` redirect to `https://slimz-e-solutions.vercel.app/`.
2. **In GitHub Repository Settings (Clean Up Stale Environments):**
   - Go to **Repository → Settings → Environments**.
   - Delete the stale environment **`Production`** (created `2026-06-25`, single failed deployment).
   - After disconnecting/deleting the duplicate Vercel project, delete **`Production – slimz-e-solutions-as3t`**.
   - Keep **`Production – slimz-e-solutions`**.
3. **Verify After Cleanup:**
   - Push a harmless commit or PR to confirm only **one** Vercel deployment check runs on GitHub.
   - Confirm `https://slimz-e-solutions.vercel.app/` continues returning `HTTP 200` and `https://slimz-e-solutions-as3t.vercel.app/` is deleted (404) or permanently redirected (301/308).
