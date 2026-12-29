# CHIP Collect skill

Give a coding agent instructions for integrating [CHIP Collect](https://docs.chip-in.asia/chip-collect/overview/introduction). The skill covers hosted checkout, webhooks, payment verification, refunds, card authorization, recurring payments, clients and account reports.

## Install

Run the [skills.sh](https://skills.sh) CLI in your project and select your coding agents:

```sh
npx skills add CHIPAsia/skill
```

To install globally for specific agents, for example Claude Code and Cursor:

```sh
npx skills add CHIPAsia/skill -g -a claude-code -a cursor
```

If your agent does not pick up the skill automatically, invoke it explicitly by name, for example `/chip-payment-gateway-integration` followed by your request.

## Try a test payment

Ask your agent:

> Use the CHIP Collect skill to generate a test payment link for RM 1.00. Create a script in my project's language, load CHIP_SECRET_KEY and CHIP_BRAND_ID from an ignored .env file, and show me how to run it and verify payment status.

In the merchant portal, select test mode. Copy your [Secret Key](https://portal.chip-in.asia/collect/developers/api-keys) and [Brand ID](https://portal.chip-in.asia/collect/developers/brands) into the local file. Never paste the secret key into chat or commit it.

Run the script and open the test checkout URL. Complete the simulated payment, then check that the purchase status is `paid`. Generating a link alone does not confirm payment.

## Manual installation

For agents that can read project files but do not support the skills CLI, run this command with Node.js 16.7 or later:

```sh
# Latest from the default branch
npx -y github:CHIPAsia/skill

# Pinned to a release tag (recommended)
npx -y github:CHIPAsia/skill#v0.2.0

# Pinned to a specific commit
npx -y github:CHIPAsia/skill#<commit-sha>
```

This copies the skill and its references into `chip-skill/`, updating the skill files there. Other files in `chip-skill/` are left untouched, and the installer refuses to write through symlinks. Tell the agent to read `chip-skill/SKILL.md`. So the agent keeps using it in later sessions, add a line such as the following to your project's `AGENTS.md` or `CLAUDE.md`:

> For CHIP Collect payment tasks, read `chip-skill/SKILL.md`.

To pin a revision, append `#` and a commit SHA or release tag to the repository name. Tags before this layout, up through `v0.1.3`, install only the original single-file skill without these references. `v0.2.0` and later include `references/`, so pinning a newer release tag installs the full skill.

## Check the payment approval example

From a source checkout, run the [payment claim check](verification/payment-claims/SKILL.md) with Node.js 26.15.1. It uses in-memory SQLite and needs no agent or CHIP credentials.

```sh
node verification/payment-claims/check.cjs
```

## References

- [CHIP Collect API schema](https://docs.chip-in.asia/openapi/chip-collect.yaml)
- [CHIP's test payment guide](https://docs.chip-in.asia/chip-collect/overview/vibe-coding-guide)
- [CHIP Send skill for payouts](https://github.com/CHIPAsia/skill-send)
