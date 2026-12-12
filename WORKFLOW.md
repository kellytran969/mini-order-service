# Mentor and Intern Workflow

Khanh does the implementation in VS Code and pushes to GitHub.
The mentor assigns tickets, reviews code, and approves merges.

## One-time setup

1. Unzip the project and open the `mini-order-service` folder in VS Code.
2. Install the recommended extensions when VS Code asks: Java, Python, and AWS Toolkit for later tickets.
3. Check the tools in the VS Code terminal:

```bash
java -version
mvn -version
node --version
git --version
```

Java 21 is the target version for this project.

4. Create the GitHub repo. Recommended name: `mini-order-service`.
   Start private while learning. Make it public later when the README is polished and no secrets exist in the history.
5. Push the scaffold to `main` as the first commit.

## Git identity check

Commits must show as kellytran969. Before the first commit, run:

```bash
git config user.name
git config user.email
```

The email should be the kellytran969 noreply address, not the Clemson email.
Never add an Assisted-by trailer to commit messages.

## Ticket workflow

For every ticket, for example MOS-1:

```bash
git checkout main
git pull
git checkout -b mos-1-money
```

Then:

1. Implement the ticket in VS Code.
2. Run the tests: `mvn test` for Java, `npm run build` inside `frontend/` for React.
3. Commit in small, clear pieces. Example messages:
   - `Add Money value object with validation`
   - `Add Money tests for currency rules`
4. Push the branch and open a pull request into `main`.
5. Send the mentor the PR link, the test output, and your answers to the ticket questions.
6. Fix review comments with new commits on the same branch.
7. Merge only after mentor approval. Then delete the branch.

## Rules

- One ticket per branch. One branch per pull request.
- Never commit AWS keys, passwords, or `.env` files with secrets.
- Never commit `node_modules/`, `target/`, or `dist/`. The `.gitignore` already covers them.
- If a test fails, paste the full error when asking for help. Do not guess.
- Small commits that each do one thing. No giant commit at the end.
