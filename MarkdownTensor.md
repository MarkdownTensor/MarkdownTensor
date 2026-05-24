# Recommended Typography Architecture for MarkdownTensor

Based on your MarkdownOffice vision:

> “AI-native Markdown spreadsheet/document operating system”

You should treat typography as part of the OS integration layer.

---

# 1. macOS → SF Pro + SF Mono

Use:

- SF Pro Display
- SF Pro Text
- SF Mono

These are already built into macOS.

You do NOT need to bundle them.

Example:

```css
:root {
  --font-ui: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;

  --font-mono: "SF Mono", "Menlo", monospace;
}
```

Advantages:

- Native Apple rendering
- Perfect spacing
- Native spreadsheet feeling
- Retina optimized
- Better GPU text rendering

Your app will instantly feel like:

- Finder
- Xcode
- Numbers
- Final Cut
- Apple-native productivity software

This is VERY important for premium perception.

---

# 2. Windows → Segoe UI + Cascadia

For Windows:

```css
:root {
  --font-ui: "Segoe UI", system-ui, sans-serif;

  --font-mono: "Cascadia Code", "Consolas", monospace;
}
```

This gives:

- Native Fluent UI feel
- Better readability
- Familiar enterprise appearance
- Professional Office-like identity

For MarkdownTensor this matters because your target users are:

- Microsoft ecosystem users
- enterprise teams
- analysts
- finance departments

Segoe UI makes the app feel trustworthy.

---

# 3. Ubuntu/Linux → Ubuntu + Noto

For Linux:

```css
:root {
  --font-ui: "Ubuntu", "Noto Sans", sans-serif;

  --font-mono: "JetBrains Mono", monospace;
}
```

Why:

- Ubuntu font is extremely readable
- Noto has excellent unicode support
- Better multilingual rendering
- Better terminal integration

Especially important for:

- engineers
- data scientists
- AI researchers
- Linux-native teams

---

# 4. Dynamic Font Switching by OS

In Tauri:

```ts
const platform = navigator.userAgent

document.documentElement.dataset.platform = platform.includes("Mac")
  ? "mac"
  : platform.includes("Win")
    ? "windows"
    : "linux"
```

Then:

```css
html[data-platform="mac"] {
  --font-ui: -apple-system, "SF Pro Text", sans-serif;
}

html[data-platform="windows"] {
  --font-ui: "Segoe UI", sans-serif;
}

html[data-platform="linux"] {
  --font-ui: "Ubuntu", "Noto Sans", sans-serif;
}
```

This is the correct architecture.

---

# 5. Should You Bundle Fonts?

## macOS

DO NOT bundle SF fonts.

Apple license restrictions.

Use system fonts only.

---

## Windows

You can rely on system Segoe UI.

No need to bundle.

---

## Linux

You SHOULD bundle fallback fonts because Linux distros vary heavily.

Bundle:

- Inter
- JetBrains Mono
- Noto Sans

Especially Noto.

---

# 6. Best Strategy for MarkdownTensor

I strongly recommend:

| Layer             | Font                                |
| ----------------- | ----------------------------------- |
| UI                | Native OS font                      |
| Spreadsheet cells | Inter                               |
| Markdown editor   | JetBrains Mono                      |
| Code blocks       | SF Mono / Cascadia / JetBrains Mono |
| Charts            | Inter                               |
| AI chat panel     | Inter                               |
| Ribbon UI         | Native OS font                      |

This hybrid approach is what premium apps do.

---

# 7. Important: Spreadsheet Typography

For spreadsheet/grid rendering:

DO NOT use OS fonts directly inside dense grid cells.

Use:

- Inter
- Aptos
- IBM Plex Sans

Why:

- Better numeric alignment
- Better tabular rendering
- Better zoom consistency
- Better virtualization rendering

Example:

```css
.sheet-grid {
  font-family: "Inter";
  font-variant-numeric: tabular-nums;
}
```

This is VERY important for MarkdownTensor because your architecture is heavily data-oriented.

---

# 8. Tauri Advantage Here

Because Tauri uses native WebView engines:

- macOS → WebKit
- Windows → WebView2
- Linux → WebKitGTK

You automatically inherit:

- native font rasterization
- native subpixel rendering
- native GPU acceleration

This is MUCH better than Electron memory-wise.

Especially for your future:

- TB-scale datasets
- CUDA/Metal acceleration
- reactive graph computation engine
- spreadsheet virtualization

as described in your MarkdownOffice Sheet architecture.

---

# 9. My Strong Recommendation

For MarkdownTensor:

## Use OS-native UI fonts

BUT

## Use Inter for spreadsheet content

This gives:

- native OS feeling
- professional spreadsheet readability
- cross-platform consistency
- better AI/workspace aesthetics

This is the exact balance used by modern productivity tools.

---

# 10. Ideal Stack for MarkdownTensor

I think your best stack is:

| Layer            | Technology                 |
| ---------------- | -------------------------- |
| Desktop shell    | Tauri                      |
| Frontend         | Svelte                     |
| Editor           | ProseMirror / CodeMirror   |
| Grid engine      | Custom Canvas/WebGL grid   |
| GPU compute      | Rust + Metal/CUDA/Vulkan   |
| Formula engine   | Rust                       |
| CRDT sync        | Yjs                        |
| Markdown parser  | remark ecosystem           |
| AI orchestration | MCP-compatible agent layer |
| Typography       | OS-native + Inter hybrid   |

That architecture aligns extremely well with your MarkdownOffice system design.
