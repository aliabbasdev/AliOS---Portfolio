# Desktop workspace

This is a responsive desktop-style workspace built with Next.js, React, and Tailwind CSS.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add an application

Add a `.tsx` file with a default-exported React component to `src/applications/`. The filename becomes the app name, and the app is discovered automatically for the desktop and Start menu. No registry update is needed.

```tsx
export default function Notes() {
  return <main>My application</main>
}
```

To customize its shortcut and window icon, add a matching image in `src/applications/icons/`. For example, `Notes.tsx` uses `icons/notes.png`. PNG, JPG, JPEG, and WebP icons are supported; apps without a matching image use the default icon.

Desktop shortcuts and Start menu entries open in managed windows. Folders and apps can be opened from either surface, and windows can be minimized, maximized, moved, or closed.

Folder contents are defined in `src/data/files.ts`. Add text entries with `fileType: "text"` and a `content` string, or image entries with `fileType: "image"` and an image `source`; both open in read-only preview windows.
