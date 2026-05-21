# Figma-style Video Platform — Complete Product Flows

> **Stack:** React + TypeScript + Tailwind CSS v4 · Dark theme (#0d0d0d base, #1e1e1e surfaces, #0d99ff accent) · Figma-accurate spacing & component hierarchy

---

## Table of Contents

1. [Application Shell](#1-application-shell)
2. [Project Grid & Browsing](#2-project-grid--browsing)
3. [Project Card Interactions](#3-project-card-interactions)
4. [Video Modal (Side Panel)](#4-video-modal-side-panel)
5. [New Project Creation](#5-new-project-creation)
6. [Share Modal](#6-share-modal)
7. [Canvas View](#7-canvas-view)
8. [Clip Edit Modal (inside Canvas)](#8-clip-edit-modal-inside-canvas)
9. [Data Model](#9-data-model)
10. [Component Map](#10-component-map)

---

## 1. Application Shell

**File:** `App.tsx`

### Layout
```
┌─────────────────────────────────────────────────┐
│  Sidebar (240px fixed)  │  Header (top bar)      │
│                         │─────────────────────── │
│  – Figma logo           │  ProjectGrid           │
│  – Nav: Recents ●,      │  (scrollable main area)│
│    Starred, Drafts      │                        │
│  – Teams list + Add     │                        │
└─────────────────────────────────────────────────┘
```

### State routing
| Condition | Rendered view |
|---|---|
| `canvasProject === null` | Full shell (Sidebar + Header + ProjectGrid) |
| `canvasProject !== null` | `<CanvasView>` replaces the entire shell |
| `selectedProject !== null` | `<VideoModal>` slides in over the shell |

### Sidebar — `Sidebar.tsx`
- Figma logo mark (SVG inline)
- Nav items: **Recents** (active, `bg-[#0d99ff]`), **Starred**, **Drafts**
- Teams section with colored initials and a **+** icon to add a team
- All items use hover-on-dark micro-interactions (`hover:bg-[#2c2c2c]`)

### Header — `Header.tsx`
- Full-width search input (`max-w-xl`) with `#0d99ff` focus ring
- Bell notification icon (right)
- User avatar — gradient circle (orange → purple) with chevron dropdown

---

## 2. Project Grid & Browsing

**File:** `ProjectGrid.tsx`

### Controls bar
| Control | Function |
|---|---|
| "Recents" label + "Last edited" sort dropdown | Visual filter label (UI-only) |
| **New** button (blue) | Opens `<NewProjectModal>` |
| Sliders icon | Filter (UI-only) |
| Grid / List toggle | Grid is active by default |

### Project data (10 mock projects)
Each project carries:
- `id`, `name`, `thumbnail` (Unsplash URL), `videoUrl` (Google sample MP4)
- `lastModified`, `owner`, `duration`
- `transcript` — timestamped lines (`MM:SS - description`)
- `summary` — paragraph AI summary
- `mom` — Minutes of Meeting text block
- `actions` — priority-tagged action items

### Grid layout
Responsive columns: `1 → 2 → 3 → 4 → 5` (sm / lg / xl / 2xl breakpoints)  
Gap: `gap-3` — compact Figma-style density

---

## 3. Project Card Interactions

**File:** `ProjectCard.tsx`

### Visual anatomy
```
┌──────────────────────┐
│  [Thumbnail 4:3]     │  ← hover reveals star + ⋯ menu
│                      │
│              [5:32]  │  ← duration badge (bottom-right)
└──────────────────────┘
  Project Name          ← truncated, turns blue on hover
  2h · Sarah Chen       ← meta row
```

### Hover overlay (top-right)
Two icon buttons appear at `opacity-0 → opacity-100`:

1. **Star** — toggles `isStarred` state; filled blue when active
2. **⋯ More** — opens dropdown menu (closes on outside click)

### Dropdown menu (3 items)
| Option | Behaviour |
|---|---|
| Open in Canvas | Calls `onOpenCanvas(project)` → replaces shell with `<CanvasView>` |
| Share | Opens `<ShareModal>` centered overlay |
| Download | Creates `<a download>` element, fires `toast.success` notifications |

### Click behaviour
- Clicking the **card body** calls `onProjectClick(project)` → opens `<VideoModal>`
- All dropdown/overlay buttons use `e.stopPropagation()` to prevent modal open

---

## 4. Video Modal (Side Panel)

**File:** `VideoModal.tsx`

### Entry / Exit
- Slides in from the **right edge** (`translateX(100%) → 0`) with 0.3s ease-out
- Backdrop blur `bg-black/50` covers the left shell; clicking backdrop closes
- `Escape` key closes via `keydown` event listener
- Video is **auto-played** on open, **paused** on close

### Header bar
```
[Project Name]       [Open in Canvas ●]  [Share]  [✕]
```

### Video Player
- Native `<video>` element, `aspect-video` ratio
- **Gradient overlay** controls at bottom:
  - Play/Pause toggle (SVG icons)
  - Seek slider (`<input type="range">`) synced to `currentTime`
  - Current time / total duration display (`M:SS` format)
  - Mute/Unmute toggle (`Volume2` / `VolumeX`)
  - Fullscreen button (native `requestFullscreen`)
- Clicking the video surface also toggles play/pause

### Tab panel (4 tabs)
Active tab uses `bg-[#0d99ff]` pill; inactive uses `text-[#999] hover:bg-[#2c2c2c]`

#### Tab 1 — Summary
- AI-generated paragraph summary
- Each sentence rendered as a numbered row with blue index
- **Copy all** button (top-right) — uses `execCommand('copy')` fallback

#### Tab 2 — MOM (Minutes of Meeting)
- Structured meeting record (date, attendees, agenda, discussion, actions, next meeting)
- Same numbered-row layout as Summary
- **Copy all** button

#### Tab 3 — Transcript
- Timestamped lines (`MM:SS - text`)
- Timestamp rendered in **blue**, clickable → seeks video to that timestamp
- **Copy all** button

#### Tab 4 — Actions
- Priority-tagged action items (`HIGH PRIORITY`, `MEDIUM`, `LOW`)
- Assignee + due date per item
- Same numbered-row layout
- **Copy all** button

### Open in Canvas
- Button calls `onOpenCanvas()` → sets `canvasProject`, clears `selectedProject`, unmounts modal, renders `<CanvasView>`

---

## 5. New Project Creation

**File:** `NewProjectModal.tsx`

### Trigger
"New" blue button in the ProjectGrid toolbar → centered overlay with scale-in animation

### Form flow
```
[Step 1] Enter project name (required, auto-focused)
         ↓
[Step 2] Auto-generated shareable link displayed + Copy button
         Link format: https://figma.com/file/{randomId}/{slug}
         ↓
[Step 3] Optional video upload (drag-and-drop area or click)
         Accepts: MP4, MOV, AVI, WebM — max 500MB
         Shows filename + file size on selection
         ↓
[Create Project] button → 3-second simulated processing
         Shows: spinner + animated progress bar
         Then: success banner (green) → auto-close after 2s
```

### Validation
- Name field required; button disabled if empty
- File input validates `file.type.startsWith('video/')`

### States
| State | UI |
|---|---|
| Default | Form with copy-link button |
| File selected | Filename shown in upload zone + blue confirmation note |
| Processing | Loader2 spin, animated progress bar, button disabled |
| Complete | Green success banner, button shows checkmark |

---

## 6. Share Modal

**File:** `ShareModal.tsx`

### Trigger points
- ProjectCard → ⋯ → Share
- VideoModal → Share button
- Both open centered overlay with scale-in animation

### Two-section layout

#### Section A — Email invite
- Email input with `Mail` icon prefix
- **Invite** button → `toast.success('Email invitation sent')`

#### Section B — Link sharing
- **Permission dropdown:** "Anyone with the link" or "Restricted"
- **Access dropdown:** "Can view" or "Can edit"
- Read-only link input (click-to-select-all)
- **Copy** button → clipboard write + `toast.success` + "Copied" state (2s)
- Dynamic info line: globe icon ("Anyone...") or lock icon ("Only people added...")

### Close paths
- Click backdrop, click ✕ button, or click "Done" (footer)

---

## 7. Canvas View

**File:** `CanvasView.tsx`

### Entry
From: ProjectCard ⋯ → "Open in Canvas", or VideoModal → "Open in Canvas"  
Effect: Replaces entire app shell; no sidebar/header visible

### Top Toolbar
```
[← Back]  |  Canvas View - {Project Name}
                              [S] [M] avatars  [Share]  [Export ●]
```
- **Back arrow** → `onClose()` returns to ProjectGrid shell
- **Collaborator avatars** — 2 simulated users (Sarah Chen, Mike Johnson) shown as colored stacked circles
- **Share** button (grey) — UI-only
- **Export** button (blue) — UI-only

### Canvas area

#### Background
- White (`bg-white`) with a **dotted grid pattern**  
  `radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)`
- Dot spacing scales with zoom: `backgroundSize: ${20 * (zoom/100)}px`
- Background position tracks pan offset

#### Pan & Zoom
| Interaction | Effect |
|---|---|
| Middle mouse button + drag | Pan canvas |
| Left click on empty canvas (select tool) + drag | Pan canvas |
| Mouse wheel | Zoom ±5% per tick (range: 50%–200%) |
| Zoom In/Out buttons | ±10% per click |
| Fit to Screen button | Reset zoom=100%, pan={0,0} |

#### Zoom Controls (top-right float)
White pill on white canvas: `[−] [zoom%] [+] | [⊡]`  
Icons rendered with dark text for visibility on white background

#### Floating Toolbar (bottom-center)
White pill, rounded-full, shadow-2xl:
```
[↖ Select] [✋ Hand] | [📝 Sticky] [T Text] | [□ Rect] [○ Circle] [— Line] | [✏ Pen] [💬 Comment]
```
Active tool: `bg-[#0d99ff] text-white` pill  
Inactive tools: `text-gray-700 hover:bg-gray-100`

### Video Clips panel (auto-generated from transcript)

Each transcript line → one **Video Clip card** (250px wide, horizontal scroll):
```
┌──────────────┐
│ [Thumbnail]  │  ← hover reveals play/edit/share/delete overlay
│  ① 0:00-1:00 │  ← clip index (blue badge) + time range
├──────────────┤
│ Clip title   │
│ Duration: 1m │
└──────────────┘
```
Cards laid out in a horizontal flex row  
Below cards: a gradient timeline bar (blue → purple)

#### Clip card hover overlay
| Button | Action |
|---|---|
| ▶ Play (center) | Plays video **inline** inside the card (replaces thumbnail with `<video>`) |
| ✏ Edit (top-right) | Opens Clip Edit Modal |
| Share (top-right) | UI-only |
| 🗑 Delete (top-right, red) | UI-only |

#### Inline video playback
- Clicking play sets `playingInlineClipId` → renders `<video>` in card
- Video starts at `clip.startTime`, auto-pauses at `clip.endTime`
- Active card gets `border-[#0d99ff] shadow-lg shadow-[#0d99ff]/20`

### Sticky Notes (drag-and-drop)

**Adding:** Click sticky note tool in floating toolbar → new note spawns at `(200 + n*20, 200 + n*20)`

**Properties:**
- `200×150px`, yellow (`#ffd93d`)
- `<textarea>` inside for free-form editing
- `cursor-move`

**Dragging (full zoom/pan-aware):**
1. `mousedown` on sticky → records `draggingObject` ID and calculates `dragOffset` compensating for zoom scale
2. `mousemove` on canvas → recalculates position:  
   `newX = (clientX - canvasRect.left - pan.x) / scaleRatio - dragOffset.x`
3. `mouseup` → clears `draggingObject`
4. `e.stopPropagation()` prevents pan from activating during drag

### Collaborator cursors
Two static simulated cursors with colored SVG arrows and name labels:
- Sarah Chen — `#ff6b6b` at (120, 80)
- Mike Johnson — `#4ecdc4` at (450, 200)

---

## 8. Clip Edit Modal (inside Canvas)

**Trigger:** ✏ Edit button on any video clip card hover overlay

### Default size
`1000×750px` centered fixed overlay

### Fullscreen toggle
Maximize button → `inset-4` full-bleed layout (reversible)

### Header
```
[✂ scissor icon]  Edit Video Clip  /  {clip title}
                  [Save ●]  [Share]  [Download]  [⊡]  [✕]
```

### Layout (two-pane)
```
┌──────────────────────┬─────────────────┐
│  Video Preview       │  Properties     │
│  (4:3 aspect ratio)  │  Panel          │
│  [▶/⏸]  [⊡]         │  (right side)   │
│                      │                 │
├──────────────────────┴─────────────────┤
│  Timeline / trim controls (bottom)     │
└────────────────────────────────────────┘
```

*(The full edit modal panel content including timeline trim UI and properties panel is rendered in the lower portion of `CanvasView.tsx`)*

### Actions
| Button | Behaviour |
|---|---|
| Save | UI-only |
| Share | UI-only |
| Download | UI-only |
| Fullscreen | Toggles `isEditModalFullscreen` state |
| ✕ / Backdrop | Closes modal, resets fullscreen state |

---

## 9. Data Model

### `Project` interface (`App.tsx`)
```typescript
interface Project {
  id: number;
  name: string;
  thumbnail: string;      // Unsplash URL
  videoUrl: string;       // MP4 URL (Google CDN samples)
  lastModified: string;   // "2h" | "1d" | "1w" etc.
  owner: string;          // "You" | person name
  duration: string;       // "5:32"
  transcript: string;     // "MM:SS - description\n..." (newline-delimited)
  summary: string;        // Multi-line paragraph (newline-delimited sentences)
  mom: string;            // Full meeting notes text block
  actions: string;        // "PRIORITY - task - owner - due\n..." (newline-delimited)
}
```

### `VideoClip` interface (`CanvasView.tsx`)
```typescript
interface VideoClip {
  id: number;
  startTime: number;   // seconds (parsed from transcript timestamp)
  endTime: number;     // next timestamp or startTime + 60
  thumbnail: string;   // project.thumbnail
  title: string;       // text after " - " in transcript line
  x: number;           // canvas position (auto-laid out)
  y: number;
}
```

### `CanvasObject` interface (`CanvasView.tsx`)
```typescript
interface CanvasObject {
  id: string;        // "sticky-{timestamp}"
  type: 'sticky' | 'shape' | 'text' | 'line';
  x: number;
  y: number;
  width?: number;
  height?: number;
  content?: string;
  color?: string;
  points?: { x: number; y: number }[];
}
```

---

## 10. Component Map

```
App.tsx
├── Sidebar.tsx              — Left nav rail
├── Header.tsx               — Search bar + notifications + user avatar
├── ProjectGrid.tsx          — Toolbar + responsive card grid + 10 mock projects
│   ├── ProjectCard.tsx      — Thumbnail, star, dropdown, click-to-open
│   │   └── ShareModal.tsx   — Email invite + link sharing overlay
│   └── NewProjectModal.tsx  — Create project form + upload + processing sim
├── VideoModal.tsx           — Right-side slide panel
│   ├── (Video Player)       — Native <video> + custom controls
│   ├── (Tab: Summary)       — Numbered line rows + copy
│   ├── (Tab: MOM)           — Numbered line rows + copy
│   ├── (Tab: Transcript)    — Clickable timestamps → seek + copy
│   ├── (Tab: Actions)       — Priority rows + copy
│   └── ShareModal.tsx       — Reused sharing overlay
└── CanvasView.tsx           — Full-screen canvas mode
    ├── (Top Toolbar)        — Back, title, collaborators, share, export
    ├── (Zoom Controls)      — Floating top-right panel
    ├── (Floating Toolbar)   — Bottom-center drawing tools
    ├── (Canvas surface)     — Pan/zoom, dotted grid, white bg
    ├── (Video Clips)        — Auto-generated from transcript, inline play
    ├── (Sticky Notes)       — Drag-and-drop, zoom/pan-aware positioning
    ├── (Collaborator cursors) — Static simulated multi-user presence
    ├── (Video Player Modal) — Clip playback overlay (centered)
    └── (Clip Edit Modal)    — Edit/trim UI, 4:3 default, fullscreen toggle
```

---

## Flow Diagrams

### Flow A — Browsing to Video Playback
```
Landing (ProjectGrid)
  └─ Click card body
       └─ VideoModal slides in (right panel)
            ├─ Auto-plays video
            ├─ Switch tabs: Summary / MOM / Transcript / Actions
            │    └─ Click timestamp → seek video
            ├─ Copy any section content
            ├─ Share button → ShareModal overlay
            └─ "Open in Canvas" → CanvasView (full replace)
```

### Flow B — Creating a New Project
```
ProjectGrid toolbar → [New] button
  └─ NewProjectModal (centered overlay)
       ├─ Type project name
       ├─ Auto-generated shareable link → [Copy]
       ├─ Optional: Upload video file (click or drag-drop)
       └─ [Create Project]
            ├─ 3s processing simulation (spinner + progress bar)
            └─ Success banner → auto-close
```

### Flow C — Sharing a Project
```
Trigger: ProjectCard ⋯ → Share
      OR VideoModal → Share
  └─ ShareModal (centered overlay)
       ├─ Email input → [Invite] → toast success
       ├─ Permission: Anyone / Restricted
       ├─ Access: Can view / Can edit
       └─ [Copy link] → clipboard + toast success
```

### Flow D — Canvas View & Clip Editing
```
ProjectCard ⋯ → "Open in Canvas"
  OR VideoModal → "Open in Canvas"
    └─ CanvasView (full screen replace)
         ├─ Pan: middle-mouse drag / left-click on empty area
         ├─ Zoom: scroll wheel / ± buttons (50%–200%)
         ├─ Add sticky note → toolbar [📝] → drag anywhere (zoom-aware)
         ├─ Hover clip card
         │    ├─ [▶ Play] → inline video in card (startTime → endTime)
         │    └─ [✏ Edit] → Clip Edit Modal
         │         ├─ Default: 1000×750px centered
         │         ├─ [⊡ Fullscreen] → inset-4 full-bleed
         │         └─ [✕] → close, reset fullscreen
         └─ [← Back] → return to ProjectGrid shell
```

---

*Last updated: May 2026*
