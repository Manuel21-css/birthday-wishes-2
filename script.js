 const correctDate = '2003-12-09';

        document.getElementById('dobForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('dob').value;
            const error = document.getElementById('errorMessage');

            if (input === correctDate) {
                window.location.href = 'birthday.html'; // Your main birthday page
            } else {
                error.classList.add('show');
                setTimeout(() => error.classList.remove('show'), 5000);
            }
        });

        // Floating balloons
        const balloons = ['🎈', '🎉', '🎇', '🎁', '🍾', '✨', '💖'];
        setInterval(() => {
            const b = document.createElement('div');
            b.className = 'balloon';
            b.textContent = balloons[Math.floor(Math.random() * balloons.length)];
            b.style.left = Math.random() * 100 + 'vw';
            b.style.animationDuration = (Math.random() * 8 + 12) + 's';
            document.getElementById('balloons').appendChild(b);
            setTimeout(() => b.remove(), 20000);
        }, 2500);

        // Sparkles
        setInterval(() => {
            const s = document.createElement('div');
            s.className = 'sparkle';
            s.style.left = Math.random() * 100 + 'vw';
            s.style.top = Math.random() * 100 + 'vh';
            s.style.animationDelay = Math.random() * 2 + 's';
            document.getElementById('sparkles').appendChild(s);
            setTimeout(() => s.remove(), 3000);
        }, 600);
