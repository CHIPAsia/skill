# Maintaining the CHIP Collect skill

Edit `skills/chip-payment-gateway-integration/`. The directory name must match the `name` in `SKILL.md`. Keep task selection and shared payment safeguards in that file. Put task-specific instructions in `references/` and link them from `SKILL.md` using relative paths.

Check API changes against the [CHIP Collect introduction](https://docs.chip-in.asia/chip-collect/overview/introduction) and [OpenAPI schema](https://docs.chip-in.asia/openapi/chip-collect.yaml). Never use live credentials for examples.

## Distribution

- `npx skills add CHIPAsia/skill` installs the skill for supported agents.
- `npx -y github:CHIPAsia/skill` runs `bin/install.cjs` to copy the same directory to `./chip-skill/`. This generated copy is gitignored. Do not edit it.
- The installer must refuse symlinked targets and non-regular files, and must not delete or overwrite unrelated files in `chip-skill/`. Keep the `lstat`/`O_NOFOLLOW` checks when changing the layout.
- Keep `README.md`, the installer and the `package.json` files list in sync when changing the layout. No build, dependencies or npm publish step are needed.

## Verify locally

Run from the repository root:

```sh
npx skills add . --list
npm pack --dry-run
root="$PWD"
tmp=$(mktemp -d)
(cd "$tmp" && node "$root/bin/install.cjs")
diff -ru skills/chip-payment-gateway-integration "$tmp/chip-skill"
```

Expect one skill, the installer and all references in the package, and no differences in the copied directory.

## Releases

Bump the version in `package.json`, update the pinned tag in the `README.md` example to the new release tag and commit. Create an annotated `vX.Y.Z` tag for the release commit and push it with `git push --follow-tags`. Existing tags retain their original layout.
