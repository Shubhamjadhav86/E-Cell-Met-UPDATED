class SoundManager {
    constructor() {
        this.sounds = {}
        this.loaded = false
    }

    preload() {
        return new Promise((resolve) => {
            const soundFiles = {
                click: '/sounds/button-click.mp3',
                launch: '/sounds/rocket-launch.mp3',
                wind: '/sounds/wind-whoosh.mp3'
            }

            let loadedCount = 0
            const totalSounds = Object.keys(soundFiles).length

            Object.entries(soundFiles).forEach(([key, path]) => {
                const audio = new Audio(path)
                audio.preload = 'auto'

                audio.addEventListener('canplaythrough', () => {
                    loadedCount++
                    if (loadedCount === totalSounds) {
                        this.loaded = true
                        resolve()
                    }
                }, { once: true })

                audio.addEventListener('error', () => {
                    // Fail silently, continue without this sound
                    loadedCount++
                    if (loadedCount === totalSounds) {
                        resolve()
                    }
                }, { once: true })

                this.sounds[key] = audio
            })

            // Timeout fallback
            setTimeout(() => {
                if (!this.loaded) {
                    this.loaded = true
                    resolve()
                }
            }, 2000)
        })
    }

    play(soundName, volume = 0.5) {
        if (this.sounds[soundName]) {
            this.sounds[soundName].volume = volume
            this.sounds[soundName].currentTime = 0
            this.sounds[soundName].play().catch(() => {
                // Ignore autoplay errors
            })
        }
    }

    stop(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName].pause()
            this.sounds[soundName].currentTime = 0
        }
    }
}

export default new SoundManager()
