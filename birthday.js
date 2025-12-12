 // Stars
        const starsContainer = document.getElementById('stars');
        for (let i = 0; i < 120; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            const size = Math.random() * 4 + 2;
            star.style.width = star.style.height = size + 'px';
            star.style.top = Math.random() * 100 + '%';
            star.style.left = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 5 + 's';
            starsContainer.appendChild(star);
        }

        // Balloons
        const emojis = ['🎈', '🎉', '🎇', '🍾', '🎁', '✨', '💖'];
        setInterval(() => {
            const b = document.createElement('div');
            b.className = 'balloon';
            b.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            b.style.left = Math.random() * 100 + 'vw';
            b.style.animationDuration = Math.random() * 10 + 12 + 's';
            document.getElementById('balloons').appendChild(b);
            setTimeout(() => b.remove(), 22000);
        }, 2200);

        // === Music Pause/Resume on Tab Visibility ===
    const music = document.getElementById('bgMusic');

    // Function to handle visibility change
    function handleVisibilityChange() {
        if (document.hidden) {
            music.pause();
            console.log("Tab hidden - music paused");
        } else {
            music.play().catch(e => {
                console.log("Playback prevented (user hasn't interacted yet):", e);
            });
            console.log("Tab visible - music resumed");
        }
    }

    // Listen for visibility changes
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Optional: Also pause on page unload (e.g., closing tab)
    window.addEventListener("beforeunload", () => {
        music.pause();
    });

    // Optional: Try to resume on user interaction if autoplay was blocked
    document.addEventListener("click", function resumeOnce() {
        music.play().catch(() => {});
        document.removeEventListener("click", resumeOnce);
    }, { once: true });