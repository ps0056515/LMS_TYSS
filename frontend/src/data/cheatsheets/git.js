/**
 * Git cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'git-commands',
    title: 'Git Commands',
    topic: 'Git',
    content: `# Git Cheat Sheet

## Init & Clone
\`\`\`bash
git init
git clone <url>
git clone --depth 1 <url>   # shallow
\`\`\`

## Status & Diff
\`\`\`bash
git status
git diff
git diff --staged
git log --oneline -10
git log -p
\`\`\`

## Add & Commit
\`\`\`bash
git add .
git add file.txt
git add -p                # patch (interactive)
git commit -m "message"
git commit --amend
\`\`\`

## Branches
\`\`\`bash
git branch
git branch feature-x
git checkout -b feature-x
git switch -c feature-x
git branch -d feature-x
\`\`\`

## Remote
\`\`\`bash
git remote -v
git push origin main
git pull origin main
git fetch
git fetch --prune         # remove stale refs
\`\`\`

## Merge & Rebase
\`\`\`bash
git merge other-branch
git rebase main
git rebase -i HEAD~3      # interactive
\`\`\`

## Stash
\`\`\`bash
git stash
git stash push -m "msg"
git stash pop
git stash list
git stash apply stash@{0}
\`\`\`

## Undo
\`\`\`bash
git checkout -- file      # discard changes
git reset HEAD file       # unstage
git reset --soft HEAD~1   # undo last commit, keep changes
git reset --hard HEAD~1   # discard commit + changes
git revert <commit>       # new commit that undoes
\`\`\`

## Tags
\`\`\`bash
git tag v1.0
git tag -a v1.0 -m "Release"
git push origin v1.0
\`\`\`
`
  },
  {
    id: 'git-workflows',
    title: 'Git Workflows & Best Practices',
    topic: 'Git',
    content: `# Git Workflows

## Branching Models
- **Git Flow**: main, develop, feature branches
- **GitHub Flow**: main + feature branches
- **Trunk-based**: short-lived branches, frequent merges

## Commit Messages
\`\`\`
type(scope): short description

Body (optional)
- bullet points
- wrap at 72 chars

Footer (optional): Refs #123
\`\`\`
Types: feat, fix, docs, style, refactor, test, chore

## .gitignore
\`\`\`
node_modules/
.env
*.log
dist/
\`\`\`

## Conflict Resolution
\`\`\`bash
git merge other
# resolve conflicts in files
git add .
git commit
\`\`\`
`
  }
];
