# CHIP Collect — Skill

Add the CHIP Collect payment-gateway skill to your project.

### Install the skill (any coding agent)

Use the [skills.sh](https://skills.sh) CLI. It detects your agents (Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI, OpenCode, Windsurf, and more) and installs the skill where each one looks for it.

```bash
npx skills add CHIPAsia/skill

# Install globally, for specific agents only
npx skills add CHIPAsia/skill -g -a claude-code -a cursor
```

The agent then loads the skill on its own when you ask it to integrate CHIP.

### Alternative: copy the file into your project

For agents the skills CLI does not support, copy the file and point the agent at it.

```bash
# Latest from the default branch
npx -y github:CHIPAsia/skill

# Pinned to a specific tag (recommended for production)
npx -y github:CHIPAsia/skill#v0.1.2

# Pinned to a specific commit
npx -y github:CHIPAsia/skill#<commit-sha>
```

This runs `bin/install.cjs` straight from the repo tarball, which copies the skill into a local `chip-skill/SKILL.md`.



### Example prompt
```bash
 Create a dummy payment link,
 The expected output is :
 - chip-env file to store CHIP`s Secret Key and Brand ID
 - executable code that will generate a checkout URL.
 - instructions where to get the credentials 
 - command to execute the code
 use chip-skill/SKILL.md as a reference.
```


### What to do next?

Once the code is generated, insert your CHIP credentials into the env file.

You can test the payment link by running the executable code then clicking the checkout URL generated to make a dummy payment. 

Please use a test mode API key to generate dummy payment link.
A dummy payment link would not redirect you to a bank page.

Get your credentials here: 

[Refer here for your brand ID](https://portal.chip-in.asia/collect/developers/api-keys)

[Refer here for your API keys](https://portal.chip-in.asia/collect/developers/api-keys)




### What it does

The SKILL.md contains manual instruction for the agent to integrate CHIP payment gateway into your system.

It also contains instruction to generate checkout URL for user to create dummy payment link so the user can test whether the integration succeed or not.

## Source Document

[CHIP API Documentation](https://docs.chip-in.asia/chip-collect/overview/introduction)

[Downloadable CHIP API markdown files](https://notes.chip-in.asia/share/2im42j9bvl/p/chip-collect-api-Npj8FQkPaY)

## Related skills

- [`npx -y github:CHIPAsia/skill`](https://github.com/CHIPAsia/skill) — this one (CHIP Collect)
- [`npx -y github:CHIPAsia/skill-send`](https://github.com/CHIPAsia/skill-send) — CHIP Send (payouts)
