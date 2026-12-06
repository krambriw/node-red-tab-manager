# node-red-tab-manager

A vertical tab and folder manager for the Node-RED sidebar. It provides a clean, hierarchical overview of your workspace flows—allowing you to group, reorder, rename, and pop out your tabs into a separate window for multi-monitor setups.

---

## Repository Structure

This repository is split into two versions to match different Node-RED architectures:

- **`/v4`**: Tailored for the classic `workspaceTabs` layout in **Node-RED v4**.
- **`/v5`**: Optimized for **Node-RED v5**, featuring folder grouping, server-side persistence, pop-out window support, and bi-directional synchronization.

---

## Features

- ?? **Folder Grouping & Reordering:** Create collapsible folders to organize large projects. Drag and drop flows into or out of folders, double-click folder names to rename them, and drag folder headers to reorder groups.
- ?? **Server-Side Folder Persistence:** Folder layouts, collapsed states, and tab mappings are stored on the server in `tab-manager-folders.json` inside your Node-RED user directory (`~/.node-red`), keeping your workspace structure identical across all browsers and computers.
- ?? **Pop-Out Window:** Detach the Tab Manager into a standalone floating window while retaining full drag-and-drop, renaming, navigation, and active Node-RED theme styling.
- ?? **Bi-Directional Tab Sync:** Reorder tabs vertically in the sidebar or horizontally in Node-RED's top bar—both stay synchronized in real time.
- ?? **Inline Renaming:** Double-click any flow tab or folder in the sidebar to rename it inline.
- ??? **Visual Status Indicators:** Disabled flows are styled with reduced opacity, italic text, and a `fa-eye-slash` icon.
- ?? **Native Theme Integration:** Automatically inherits your active Node-RED editor theme and CSS variables (including dark themes).

---

## How Storage & Multi-Browser Sync Works

- **Flows (`flows.json`):** Tab order and tab names are stored natively in Node-RED's `flows.json` when you click **Deploy**.
- **Folders (`tab-manager-folders.json`):** Folder definitions and tab-to-folder assignments are saved automatically to `<userDir>/tab-manager-folders.json` via the plugin's admin HTTP endpoints (`/tab-manager/folders`).
- **Stale Browser Tabs:** Clicking **Deploy** from an outdated browser tab will trigger Node-RED's standard flow conflict check without overwriting `tab-manager-folders.json`. However, making folder edits inside an unrefreshed browser tab will push that tab's local folder state to the server—click the **Refresh** button (`?`) in the Tab Manager toolbar if you switch between open browser sessions.

---

## Installation

### Via Node-RED Palette Manager
1. Open Node-RED and go to **Menu ? Manage Palette ? Install**.
2. Search for `@krambriw/node-red-tab-manager-v5` and click **Install**.
3. Restart Node-RED and hard-refresh your browser (`Ctrl + F5` or `Cmd + Shift + R`).

### Local / Manual Installation
1. Navigate to your Node-RED user directory (usually `~/.node-red`):
   ```bash
   cd ~/.node-red
   ```
2. Install the desired version folder locally:
   ```bash
   npm install /path/to/node-red-tab-manager/v5
   ```
3. Restart Node-RED and hard-refresh your browser (`Ctrl + F5` or `Cmd + Shift + R`).

---

## License

Licensed under the **MIT License** — free to use, modify, and distribute.
