# Project decisions

- GitHub Pages installs dependencies from `bun.lock` with a pinned Bun version and `--frozen-lockfile`, matching the app's package manager without relying on the stale npm lockfile.