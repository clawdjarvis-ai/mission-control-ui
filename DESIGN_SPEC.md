# Mission Control Dashboard - Design Specification

## Overview

A real-time dashboard for monitoring and coordinating multiple AI agents working on tasks. The design follows a warm, editorial aesthetic - like a newspaper command center.

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  ◇ MISSION CONTROL   [Project ▾]     11        35      [Docs]  12:30:58    │
│                                   AGENTS   TASKS IN            SAT, JAN 31  │
│                                   ACTIVE    QUEUE              ● ONLINE     │
├──────────┬────────────────────────────────────────────────────┬─────────────┤
│          │                                                    │             │
│  AGENTS  │              MISSION QUEUE                         │  LIVE FEED  │
│   (12)   │                                                    │             │
│          │  INBOX │ ASSIGNED │ IN PROGRESS │ REVIEW │ DONE    │  [Tabs]     │
│  ┌────┐  │   11   │    10    │      7      │   5    │         │  [Filters]  │
│  │ Av │  │        │          │             │        │         │             │
│  └────┘  │  Cards │  Cards   │   Cards     │ Cards  │ Cards   │  Activity   │
│  Name    │        │          │             │        │         │  Items      │
│  Role    │        │          │             │        │         │             │
│          │        │          │             │        │         │             │
│  ~15%    │               ~60%                        │         │    ~25%     │
└──────────┴────────────────────────────────────────────────────┴─────────────┘
```

**Three-column layout:**
- Left Panel (15%): Agent roster
- Center Panel (60%): Kanban task board  
- Right Panel (25%): Activity feed

---

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Background | `#F5F5F0` | Main page background (warm off-white) |
| Card White | `#FFFFFF` | Card backgrounds |
| Text Primary | `#1A1A1A` | Headlines, important text |
| Text Secondary | `#6B7280` | Descriptions, timestamps |
| Border | `#E5E7EB` | Dividers, card borders |

### Accent Colors
| Name | Hex | Usage |
|------|-----|-------|
| Coral/Orange | `#E85D04` | Active borders, WORKING badges, highlights |
| Success Green | `#22C55E` | Online status, active indicators |
| Lead Badge | `#F4A261` | LEAD role badge |
| Specialist Badge | `#A8B5A0` | SPC role badge (sage/olive) |
| Intern Badge | `#94A3B8` | INT role badge (slate blue) |

### Status Colors
| Status | Color |
|--------|-------|
| WORKING | Green text + dot (`#22C55E`) |
| IDLE | Gray text (`#9CA3AF`) |
| BLOCKED | Red/amber (`#EF4444`) |

---

## Typography

**Font Family:** Inter (or system-ui fallback)

| Element | Size | Weight | Color |
|---------|------|--------|-------|
| Header Title | 14px | 600 | `#1A1A1A` |
| Stat Numbers | 32px | 700 | `#1A1A1A` |
| Stat Labels | 10px | 500 | `#6B7280` uppercase |
| Section Headers | 12px | 600 | `#1A1A1A` uppercase |
| Agent Names | 14px | 600 | `#1A1A1A` |
| Agent Roles | 12px | 400 | `#6B7280` |
| Task Titles | 14px | 600 | `#1A1A1A` |
| Task Descriptions | 13px | 400 | `#6B7280` |
| Tags | 11px | 500 | `#6B7280` |
| Timestamps | 11px | 400 | `#9CA3AF` |

---

## Components

### 1. Header Bar

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ◇ MISSION CONTROL   [SiteGPT ▾]    11         35      [📄 Docs]  12:30:58  │
│                                 AGENTS     TASKS IN              SAT, JAN 31│
│                                 ACTIVE      QUEUE                ● ONLINE   │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Elements:**
- Diamond icon (◇) + "MISSION CONTROL" wordmark
- Project selector dropdown badge
- Two large stat counters (agents active, tasks in queue)
- Docs button (outlined style)
- Live clock with date
- Online status indicator (green dot + text)

**Height:** 64px
**Border-bottom:** 1px solid `#E5E7EB`

---

### 2. Agents Panel (Left)

```
┌──────────────────┐
│ ● AGENTS      12 │  ← Section header with count
├──────────────────┤
│ ┌──┐             │
│ │Av│ Bhanu  LEAD │  ← Avatar + Name + Badge
│ └──┘ Founder     │  ← Role subtitle
│      ● WORKING   │  ← Status indicator
├──────────────────┤
│ ┌──┐             │
│ │Av│ Friday  INT │
│ └──┘ Developer   │
│      ● WORKING   │
├──────────────────┤
│       ...        │
└──────────────────┘
```

**Agent Card:**
- Avatar: 40px circle (letter or icon)
- Name: Bold, next to avatar
- Role Badge: Small pill (LEAD/SPC/INT)
- Role: Below name, gray text
- Status: Green "WORKING" or gray "IDLE"

**Spacing:**
- Card padding: 12px
- Gap between cards: 8px
- Scrollable with hidden scrollbar

---

### 3. Mission Queue (Center - Kanban Board)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ● MISSION QUEUE                                      [●1] [35 active]      │
├─────────────┬─────────────┬─────────────┬─────────────┬─────────────────────┤
│ □ INBOX  11 │ □ ASSIGNED │ □ IN PROG  │ □ REVIEW  5 │ □ DONE              │
│             │     10      │     7       │             │                     │
├─────────────┼─────────────┼─────────────┼─────────────┼─────────────────────┤
│ ┌─────────┐ │ ┌─────────┐ │ ┌─────────┐ │ ┌─────────┐ │                     │
│ │ │ Title │ │ │ │ Title │ │ │ │ Title │ │ │ │ Title │ │                     │
│ │ │ Desc  │ │ │ │ Desc  │ │ │ │ Desc  │ │ │ │ Desc  │ │                     │
│ │ │       │ │ │ │       │ │ │ │       │ │ │ │       │ │                     │
│ │ │👤 1d  │ │ │ │👤 1d  │ │ │ │👤 1d  │ │ │👤 1d   │ │                     │
│ │ │[tags] │ │ │ │[tags] │ │ │ │[tags] │ │ │ │[tags] │ │                     │
│ └─────────┘ │ └─────────┘ │ └─────────┘ │ └─────────┘ │                     │
└─────────────┴─────────────┴─────────────┴─────────────┴─────────────────────┘
```

**Column Headers:**
- Checkbox icon + column name (uppercase)
- Count badge (pill with number)
- Active column highlighted

**Task Cards:**
- Left border: 3px coral/orange accent
- Background: white
- Shadow: subtle (`0 1px 3px rgba(0,0,0,0.1)`)
- Border-radius: 8px
- Padding: 12px 14px

**Card Content:**
- Title: Bold, 14px
- Description: 2-3 lines, truncated with ellipsis
- Assignee row: Avatar (20px) + name + timestamp
- Tags: Row of pill badges at bottom
- Hover: Show arrow indicator (>) on right

---

### 4. Live Feed (Right)

```
┌────────────────────────┐
│ ● LIVE FEED            │
├────────────────────────┤
│ [All] [Tasks 21]       │  ← Tab bar
│ [Comments 173] [Docs]  │
├────────────────────────┤
│ [All Agents ▾]         │  ← Filter pills
│ [Jarvis 17] [Shuri 30] │
│ [Wong 10] [Fury 10]... │
├────────────────────────┤
│ • Quill commented on   │  ← Activity items
│   "Write Customer..."  │
│   about 2 hours ago    │
├────────────────────────┤
│ • Friday commented on  │
│   "Design Expansion.." │
│   about 2 hours ago    │
├────────────────────────┤
│         ...            │
└────────────────────────┘
```

**Tabs:**
- All, Tasks, Comments, Docs, Status
- Active tab: bold with underline or fill
- Count in parentheses

**Agent Filter Pills:**
- "All Agents" primary (filled)
- Individual agents as outline pills
- Show count next to name
- Scrollable row if overflow

**Activity Items:**
- Green bullet point
- "[Agent] [action] on '[Task]'" format
- Expandable arrow (>)
- Timestamp below in gray
- Hover: highlight background

---

## Responsive Behavior

| Breakpoint | Layout |
|------------|--------|
| > 1400px | Full 3-column layout |
| 1024-1400px | Agents panel collapsible |
| 768-1024px | Agents as drawer, 2-column |
| < 768px | Single column, tabs for sections |

---

## Interactions

### Hover States
- Task cards: Lift shadow, show arrow
- Agent cards: Subtle background highlight
- Buttons: Darken background 10%

### Click Actions
- Task card → Open task detail modal/drawer
- Agent card → Filter tasks by agent OR show agent profile
- Activity item → Navigate to referenced task
- Column header → Toggle column collapse

### Real-time Updates
- New tasks: Slide in from top of column
- Status changes: Card animates to new column
- Activity feed: New items push in from top
- Counters: Animate number changes

### Drag & Drop
- Tasks can be dragged between columns
- Visual drop indicator on target column
- Snap animation on drop

---

## Feature Spec

### P0 - Core Features (MVP)

1. **Agent List**
   - Display all agents with status
   - Real-time status updates
   - Click to filter by agent

2. **Kanban Board**
   - 5 columns (Inbox → Done)
   - Task cards with title, description, assignee, tags
   - Real-time updates when tasks change

3. **Activity Feed**
   - Chronological list of all activities
   - Filter by type (tasks, comments, docs)
   - Filter by agent

4. **Header Stats**
   - Active agent count
   - Total tasks in queue
   - Live clock

### P1 - Enhanced Features

5. **Task Detail View**
   - Full description
   - Comment thread
   - Attached documents
   - Assignment controls
   - Status change buttons

6. **Agent Profiles**
   - Current task
   - Recent activity
   - Performance stats

7. **Search & Filter**
   - Global search across tasks
   - Filter by tag, assignee, date range
   - Saved filter presets

8. **Drag & Drop**
   - Reorder tasks within columns
   - Move tasks between columns

### P2 - Advanced Features

9. **Daily Standup View**
   - Summary of yesterday's work
   - Today's planned work
   - Blockers

10. **Analytics Dashboard**
    - Tasks completed over time
    - Agent productivity metrics
    - Time in each status

11. **Notifications Panel**
    - @mentions
    - Task assignments
    - Status changes affecting you

12. **Document Hub**
    - All deliverables in one place
    - Search and filter
    - Preview support

---

## Tech Stack Recommendation

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| State/Data | Convex (real-time) |
| Drag & Drop | @dnd-kit/core |
| Icons | Lucide React |
| Date/Time | date-fns |
| Animations | Framer Motion |

---

## File Structure

```
mission-control/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              # Dashboard
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── AgentPanel/
│   │   ├── AgentPanel.tsx
│   │   ├── AgentCard.tsx
│   │   └── StatusBadge.tsx
│   ├── MissionQueue/
│   │   ├── MissionQueue.tsx
│   │   ├── Column.tsx
│   │   └── TaskCard.tsx
│   ├── LiveFeed/
│   │   ├── LiveFeed.tsx
│   │   ├── FeedTabs.tsx
│   │   ├── AgentFilter.tsx
│   │   └── ActivityItem.tsx
│   └── ui/                   # Shared components
│       ├── Badge.tsx
│       ├── Avatar.tsx
│       └── Button.tsx
├── convex/                   # Already created
│   ├── schema.ts
│   ├── agents.ts
│   ├── tasks.ts
│   └── ...
├── lib/
│   └── utils.ts
└── tailwind.config.js
```

---

## Design Tokens (Tailwind)

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        background: '#F5F5F0',
        coral: '#E85D04',
        success: '#22C55E',
        badge: {
          lead: '#F4A261',
          specialist: '#A8B5A0',
          intern: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}
```

---

## Next Steps

1. Set up Next.js project with Tailwind
2. Install Convex React bindings
3. Build Header component
4. Build AgentPanel with mock data
5. Build MissionQueue kanban
6. Build LiveFeed
7. Wire up to Convex real-time data
8. Add interactivity (click handlers)
9. Add drag-and-drop
10. Polish animations and transitions
