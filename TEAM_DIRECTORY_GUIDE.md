# Team Directory - File Structure Guide

## 📁 WHERE EVERYTHING IS LOCATED

### 1. **TEAM DATA (Edit Here)**
**File:** `src/data/teamMembers.ts`
**Purpose:** All team member information - names, roles, emails, LinkedIn

**What to edit:**
- Member names
- Roles/positions
- Email addresses
- LinkedIn URLs

**Structure:**
- `CORE_TEAM_2025` - Current team (2025-26)
- `CORE_ELITE_TEAM` - Elite team (2021-22)
- `SEED_TEAM` - Seed team (Pre-2021-22)

---

### 2. **PAGE COMPONENTS**

#### Main Page
**File:** `src/app/team/page.tsx`
**Purpose:** Entry point for team directory page
**Don't edit this** - Just imports TextTeamSection

#### Team Section Component
**File:** `src/app/team/TextTeamSection.tsx`
**Purpose:** Main logic - dropdown, team selection, display
**Edit for:** Changing dropdown options, team labels, page title/subtitle

#### Member Row Component
**File:** `src/app/team/TextMemberRow.tsx`
**Purpose:** Individual member row display (name, role, icons)
**Edit for:** Changing member row layout

---

### 3. **STYLING**

**File:** `src/app/team/team.module.css`
**Purpose:** All CSS for team directory page

**Edit for:**
- Colors
- Font sizes
- Spacing
- Hover effects
- Layout

---

## ✏️ HOW TO ADD/EDIT TEAM MEMBERS

### Step 1: Open Data File
Open: `src/data/teamMembers.ts`

### Step 2: Find Your Team Section
- For 2025-26 team → `CORE_TEAM_2025`
- For 2021-22 team → `CORE_ELITE_TEAM`
- For Seed team → `SEED_TEAM`

### Step 3: Add Member
```typescript
{
  name: 'Member Name',
  role: 'Their Position',
  email: 'their.email@met.edu',
  linkedin: 'https://linkedin.com/in/their-profile'
}
```

### Step 4: Save File
Changes will automatically reflect on page!

---

## 🎨 CUSTOMIZATION GUIDE

### Change Page Title
**File:** `src/app/team/TextTeamSection.tsx`
**Line:** ~33-35
```tsx
<h1 className={styles.pageTitle}>
  Team <span className={styles.titleHighlight}>Directory</span>
</h1>
```

### Change Dropdown Labels
**File:** `src/app/team/TextTeamSection.tsx`
**Line:** ~48-52
```tsx
<option value="core2025">2025-26 Core Team</option>
<option value="coreElite">Core Elite (2021-22)</option>
<option value="seed">Seed Team</option>
```

### Change Colors
**File:** `src/app/team/team.module.css`
- Primary color: Search for `var(--primary-color, #FF1744)`
- Change any color values

---

## 📋 QUICK REFERENCE

| What to Edit | File Location |
|-------------|---------------|
| Member data | `src/data/teamMembers.ts` |
| Page title/subtitle | `src/app/team/TextTeamSection.tsx` |
| Dropdown options | `src/app/team/TextTeamSection.tsx` |
| Colors/styling | `src/app/team/team.module.css` |
| Member row layout | `src/app/team/TextMemberRow.tsx` |

---

## 🌐 LIVE URL
http://localhost:3000/team

---

## 💡 TIPS

1. **Always edit** `src/data/teamMembers.ts` for member information
2. **Don't edit** `page.tsx` - it's just a wrapper
3. **Keep team arrays** in list format for easy management
4. **Use proper email format** in data file (without `mailto:`)
5. **Full LinkedIn URLs** work best

---

## ⚠️ IMPORTANT FILES (DO NOT DELETE)

- `src/data/teamMembers.ts` - Team data
- `src/app/team/TextTeamSection.tsx` - Main component
- `src/app/team/TextMemberRow.tsx` - Member display
- `src/app/team/team.module.css` - Styling
- `src/app/team/page.tsx` - Page entry
