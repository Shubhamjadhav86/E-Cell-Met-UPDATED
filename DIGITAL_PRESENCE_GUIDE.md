# 📊 Digital Presence Section - Configuration Guide

## 📍 Location
**File Path:** `src/components/DigitalPresence.tsx`

## ✏️ How to Edit Counter Values

Open the file and find the `STATS` array at the top (starting around line 6). This is where you can edit all counter values and links.

### Current Configuration:

```typescript
const STATS = [
  {
    label: 'WhatsApp Community',
    value: 250,                                          // 👈 EDIT THIS NUMBER
    link: 'https://chat.whatsapp.com/YOUR_LINK',        // 👈 EDIT THIS LINK
    color: 'whatsapp',
    icon: (...)
  },
  {
    label: 'Instagram Followers',
    value: 650,                                          // 👈 EDIT THIS NUMBER
    link: 'https://www.instagram.com/YOUR_HANDLE/',     // 👈 EDIT THIS LINK
    color: 'instagram',
    icon: (...)
  },
  {
    label: 'LinkedIn Followers',
    value: 550,                                          // 👈 EDIT THIS NUMBER
    link: 'https://www.linkedin.com/company/YOUR_COMPANY/', // 👈 EDIT THIS LINK
    color: 'linkedin',
    icon: (...)
  },
  {
    label: 'Medium Followers',
    value: 320,                                          // 👈 EDIT THIS NUMBER
    link: 'https://medium.com/@YOUR_HANDLE',            // 👈 EDIT THIS LINK
    color: 'medium',
    icon: (...)
  },
  {
    label: 'Website Visitors',
    value: 4000,                                         // 👈 EDIT THIS NUMBER
    link: null,  // This scrolls to top, don't change
    color: 'website',
    icon: (...)
  }
]
```

## 🎯 What You Can Edit

### 1. **Counter Values** (Numbers that animate)
Change the `value` property for each platform:
- WhatsApp: `250`
- Instagram: `650`
- LinkedIn: `550`
- Medium: `320`
- Website: `4000`

### 2. **Social Media Links**
Replace `YOUR_LINK`, `YOUR_HANDLE`, or `YOUR_COMPANY` with your actual links:
- **WhatsApp**: Replace entire link with your WhatsApp group invite link
- **Instagram**: Replace `YOUR_HANDLE` with your Instagram username
- **LinkedIn**: Replace `YOUR_COMPANY` with your LinkedIn company name
- **Medium**: Replace `YOUR_HANDLE` with your Medium username
- **Website**: Keeps `null` (scrolls to top when clicked)

### 3. **Labels** (Text displayed below numbers)
Change the `label` property to customize the text:
```typescript
label: 'Instagram Followers',  // Change this text
```

## 🎨 Platform Colors (Advanced)

If you want to change colors, edit the CSS file at:
**`src/styles/digital-presence.css`**

Look for these classes:
- `.stat-icon-whatsapp` - Green (#25D366)
- `.stat-icon-instagram` - Pink (#E1306C)
- `.stat-icon-linkedin` - Blue (#0077B5)
- `.stat-icon-medium` - White (#ffffff)
- `.stat-icon-website` - Red (var(--primary-color))

## 📝 Quick Example

To change Instagram followers from 650 to 1500:

**Before:**
```typescript
{
  label: 'Instagram Followers',
  value: 650,
  link: 'https://www.instagram.com/YOUR_HANDLE/',
  ...
}
```

**After:**
```typescript
{
  label: 'Instagram Followers',
  value: 1500,
  link: 'https://www.instagram.com/ecell_met/',
  ...
}
```

## ✨ Features Included

✅ Animated counters (0 → target value)
✅ Scroll-triggered animation (30% visible)
✅ One-time animation (won't repeat)
✅ Staggered start (100ms delay between cards)
✅ Pulse effect during counting
✅ Glassmorphism design
✅ Platform-specific colors
✅ Hover effects (lift + shadow)
✅ Clickable links (opens in new tab)
✅ Responsive design (mobile-friendly)
✅ Scroll to top on Website card click

## 🔧 Add More Platforms

To add a new platform (e.g., YouTube):

1. Add a new object to the `STATS` array:
```typescript
{
  label: 'YouTube Subscribers',
  value: 1200,
  link: 'https://www.youtube.com/@YOUR_CHANNEL',
  color: 'youtube',
  icon: (
    <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
      <path d="YOUR_YOUTUBE_ICON_PATH"/>
    </svg>
  )
}
```

2. Add YouTube colors to CSS:
```css
.stat-icon-youtube {
    background: rgba(255, 0, 0, 0.1);
    border: 2px solid rgba(255, 0, 0, 0.3);
}

.stat-icon-youtube .stat-icon {
    color: #FF0000;
}
```

## 🚀 That's It!

Save the file and the changes will reflect immediately (hot reload should work).

---

**Need Help?** The main editable values are in lines 6-90 of `DigitalPresence.tsx`
