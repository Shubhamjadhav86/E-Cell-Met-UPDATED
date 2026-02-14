# Sound Files Required for Cinematic Preloader

The preloader expects 3 sound files in this directory:

## Required Files:

### 1. `button-click.mp3`
- **Type**: Mechanical/technology click sound
- **Duration**: 100-200ms
- **Volume**: Set to 0.4 in code
- **Trigger**: When user clicks "INITIATE LAUNCH" button

**Suggested Sources**:
- https://freesound.org/search/?q=button+click+mechanical
- https://mixkit.co/free-sound-effects/click/

### 2. `rocket-launch.mp3`
- **Type**: Deep rocket ignition/thrust sound
- **Duration**: 3-4 seconds
- **Volume**: Set to 0.6 in code
- **Trigger**: Start of launch sequence (Stage 2)

**Suggested Sources**:
- https://freesound.org/search/?q=rocket+launch
- https://mixkit.co/free-sound-effects/rocket/
- https://pixabay.com/sound-effects/search/rocket/

### 3. `wind-whoosh.mp3`
- **Type**: Soft ambient wind/whoosh
- **Duration**: 2-3 seconds
- **Volume**: Set to 0.3 in code
- **Trigger**: Smoke swirl effect (Stage 3)

**Suggested Sources**:
- https://freesound.org/search/?q=wind+whoosh
- https://mixkit.co/free-sound-effects/wind/

---

## Current Status:

✅ Directory created: `public/sounds/`
✅ SoundManager implemented with preloading
✅ Error handling (works without sounds)
⏳ **Need to download and add MP3 files**

## Installation:

1. Download the 3 sound files from suggested sources
2. Rename them exactly as shown above
3. Place in `public/sounds/` directory
4. Refresh the page - sounds will play automatically

## Note:

The preloader will work fine without sound files. The SoundManager is designed to fail gracefully if files are missing.
