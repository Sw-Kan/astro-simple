## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Description

this is a blog template development project based on Astro.
currently, it's a starter project, please clean unused files then start the work.

this project use typescript+tailwindcss+lucide+katex and remark astro plugins, details on `package.json`.

## Project Structure

src/
|-components # common components
|-pages # page route components
|-layouts # global components
|-styles # styles
|-assets # static resources

it's current structure, it can be extend with need.

## Coding Style

typescript

- use `interface` to define props types.
- named components with PascalCase style.

if exists some astro problems, please call astro-doc mcp to get latest documentation.

## Build Command

```
pnpm dev       # start develop server
pnpm build     # pnpm build produce version
pnpm add       # add dependencies
pnpm astro add   # add astro integrations
```

## Never Rules

- Never modify any files in dist directory.
- Never use `any` type in components.
- Never check out branches.

## Commit Spec

- format: type(scope): description
- type: feat / fix / docs / style / test / refactor / chore
