# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Appwrite post slugs

Post slugs are stored separately from Appwrite document IDs, so they can be longer than Appwrite's 36-character ID limit. In the post collection, add an optional String attribute named `slug` with a size of 255 and create a unique index on it. New posts use this attribute in their URLs; existing posts without it continue to work through their document IDs.

The `content` attribute must also be sized for the rich-text body rather than left at 255 characters.

## Public post access

Enable **Document Security** on the Appwrite posts collection so the per-document permissions set by the app are enforced. Active posts are readable by anyone; inactive posts remain readable only by their author. Only the author is granted update and delete permissions. Existing documents created before these permissions were added need their permissions updated in Appwrite (or through a trusted migration) to make them publicly readable.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
