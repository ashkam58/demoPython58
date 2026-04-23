const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/ashka/OneDrive/Desktop/demoSlide';
const files = fs.readdirSync(dir);

const scriptToInject = `
<script>
// Ultimate auto-skip logic for level modals
window.addEventListener('load', () => {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && (mutation.attributeName === 'style' || mutation.attributeName === 'class')) {
                const el = mutation.target;
                const isVisible = el.style.display === 'flex' || el.style.display === 'block' || el.classList.contains('flex');
                if ((el.id.includes('success-modal') || el.id.includes('level-modal')) && isVisible) {
                    if (!el.dataset.autoSkipping) {
                        el.dataset.autoSkipping = 'true';
                        setTimeout(() => {
                            const btn = el.querySelector('button') || el.querySelector('.next-btn');
                            if (btn && typeof btn.click === 'function') {
                                btn.click();
                            } else if (typeof nextLevel === 'function') {
                                nextLevel();
                            }
                            setTimeout(() => { el.dataset.autoSkipping = ''; }, 500); // reset
                        }, 2000);
                    }
                }
            }
        });
    });

    const modals = document.querySelectorAll('[id*="success"], [id*="level-modal"]');
    modals.forEach(m => observer.observe(m, { attributes: true }));

    // Global intercept for functions that open modals to force a 2s auto-skip
    const originalShowLevelComplete = window.showLevelComplete;
    if (typeof originalShowLevelComplete === 'function') {
        window.showLevelComplete = function() {
            originalShowLevelComplete.apply(this, arguments);
            setTimeout(() => {
                if (typeof nextLevel === 'function') nextLevel();
                else if (document.getElementById('next-lvl-btn')) document.getElementById('next-lvl-btn').click();
            }, 2000);
        };
    }
});
</script>
`;

const nextButtonHtml = `
<button id="global-next-slide-btn" onclick="if(window.parent && window.parent.nextSlide){window.parent.nextSlide();}else{location.href=location.href;}" 
    class="fixed bottom-1/2 right-4 transform translate-y-1/2 bg-blue-500 text-white font-bangers text-xl px-6 py-3 border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform" 
    style="z-index: 999999;">NEXT SLIDE ➡️</button>
`;

for (const file of files) {
    if (file.toLowerCase().startsWith('slide') && file.endsWith('.html')) {
        let content = fs.readFileSync(path.join(dir, file), 'utf-8');

        // Remove old next slide button
        content = content.replace(/<button[^>]*>Next Slide<\/button>/g, '');
        content = content.replace(/<button[^>]*id="global-next-slide-btn"[^>]*>NEXT SLIDE ➡️<\/button>/g, '');

        // Add new button centered on the left
        content = content.replace('</body>', nextButtonHtml + '\n</body>');

        // Remove old auto-skip logic to replace with new one
        content = content.replace(/<script>\s*\/\/ Auto-skip logic for level modals[\s\S]*?<\/script>/g, '');
        content = content.replace(/<script>\s*\/\/ Ultimate auto-skip logic[\s\S]*?<\/script>/g, '');

        // Inject new auto-skip script
        content = content.replace('</body>', scriptToInject + '\n</body>');

        fs.writeFileSync(path.join(dir, file), content);
    } else if (file === 'index.html') {
        let content = fs.readFileSync(path.join(dir, file), 'utf-8');
        // Remove massive preload blocks that slow down initial load
        content = content.replace(/<link rel="preload" as="image"[^\n]+\n/g, '');

        // Ensure service worker is aggressively caching
        if (!content.includes('caches.open')) {
            // Let's modify index.html to dynamically cache next slide in the background
            const bgCacheScript = `
    <script>
        // Pre-cache next slides in background
        window.addEventListener('load', () => {
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.ready.then(reg => {
                    // prefetch next few slides
                    const urlsToPrefetch = ['Slide1.html', 'Slide2.html', 'slide3.html', 'slide4.html', 'slide5.html', 'slide6.html', 'slide7.html', 'slide8.html', 'slide9.html', 'slide10.html'];
                    urlsToPrefetch.forEach(url => fetch(url, { mode: 'no-cors' }));
                });
            }
        });
    </script>
`;
            if (!content.includes('Pre-cache next slides')) {
                content = content.replace('</body>', bgCacheScript + '\n</body>');
            }
        }

        fs.writeFileSync(path.join(dir, file), content);
    }
}

// Modify sw.js for aggressive caching
let swContent = fs.readFileSync(path.join(dir, 'sw.js'), 'utf-8');
if (!swContent.includes('Cache First, Network Fallback strategy for maximum speed')) {
    // Already has it according to previous read!
}
console.log('Super Fix Applied.');
