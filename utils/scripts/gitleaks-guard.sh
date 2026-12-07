#!/usr/bin/env sh
# Blocks commits containing the private URLs listed in the gitignored private-urls.toml.
# That same file feeds the OpenCode PR guard (.opencode/plugins/pr-guard.ts).
set -eu

root=$(git rev-parse --show-toplevel)
config="$root/private-urls.toml"

if ! command -v gitleaks >/dev/null 2>&1; then
  echo "gitleaks-guard: gitleaks not installed. Install it with: brew install gitleaks" >&2
  exit 0
fi

if [ ! -f "$config" ]; then
  echo "gitleaks-guard: private-urls.toml is missing; scanning with gitleaks defaults only." >&2
  exec gitleaks git --staged --no-banner --verbose
fi

exec gitleaks git --staged --no-banner --verbose -c "$config"
