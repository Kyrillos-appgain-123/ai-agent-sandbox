# AI Agent Sandbox created by ai sara

A minimal Node.js HTTP API for testing the Jira-to-pull-request workflow in CG-702. The baseline includes `add(a, b)` and a passing unit test. It runs without dependencies, a database, or any API keys.

## Run locally

```sh
npm test
npm start
```

| Request | Expected response |
| --- | --- |
| `http://127.0.0.1:3000/health` | `200` with `{"status":"ok"}` |
| `http://127.0.0.1:3000/calculate?a=2&b=3` | `200` with `{"result":5}` |
| `http://127.0.0.1:3000/calculate?a=2` | `400` with an error about the missing input |

## Troubleshooting

### Running `npm test`

Run the tests from the `ai-agent-sandbox` folder, the one that contains `package.json`:

```sh
cd ai-agent-sandbox
npm test
```

- If you run it from the wrong folder, npm fails with a missing `package.json` error (ENOENT). Change into the folder that contains `package.json` and try again.
- The project has no dependencies, so you don't need `npm install` first.
- If `npm test` still fails, run `node --version` to check your Node.js version. `node --test` needs a recent Node.js.

## Push to GitHub

Create an empty private repo named `ai-agent-sandbox` and leave GitHub's README option unchecked. Extract the ZIP into a new local folder. Opening that folder should show `README.md`, `package.json`, `src`, `test`, and `.github` together.

### Upload in the browser

Open the new repository's upload page. Drag the files and folders from **inside** the extracted folder into the upload area. Upload `.github` as a folder so the workflow keeps its full path, `.github/workflows/ci.yml`.

### Push with Git

Run these commands from the folder that contains `package.json` and replace `YOUR_USERNAME` with your GitHub username.

```sh
git init -b main
git add .
git commit -m "Initial sandbox backend"
git remote add origin https://github.com/YOUR_USERNAME/ai-agent-sandbox.git
git push -u origin main
```

Check that `.github/workflows/ci.yml` appears in the repo. It runs `npm test` when a pull request is opened or updated.

## Create the sandbox Jira tickets

| Ticket | Title |
| --- | --- |
| `SBX-1` | Add a subtract(a, b) function with a test |
| `SBX-2` | Add a multiply(a, b) function with a test |
| `SBX-3` | Rename add() to sum() everywhere |

For the CI failure case, start with a test expecting `multiply(2, 3)` to return `7`. Once CI fails, ask the agent to fix it and check the next run on the same PR.

For the conflict case, wait until the `SBX-3` PR is open. Edit the single `add` line in `src/math.js` on `main` to `export function add(a, b) { return Number(a) + Number(b); }`. Ask the agent to update its branch, then resolve the reported conflict. Check that the result retains both the `sum` name and the numeric conversion and that the API still returns `5` for `a=2&b=3`.
