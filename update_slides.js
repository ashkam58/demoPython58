const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/ashka/OneDrive/Desktop/demoSlide';
const files = fs.readdirSync(dir);

const scriptToInject = `
<script>
// Auto-skip logic for level modals
window.addEventListener('load', () => {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && (mutation.attributeName === 'style' || mutation.attributeName === 'class')) {
                const el = mutation.target;
                const isVisible = el.style.display === 'flex' || el.classList.contains('flex');
                if ((el.id === 'success-modal' || el.id === 'level-modal') && isVisible) {
                    if (!el.dataset.autoSkipping) {
                        el.dataset.autoSkipping = 'true';
                        setTimeout(() => {
                            const btn = el.querySelector('button');
                            if (btn && typeof btn.click === 'function') {
                                btn.click();
                            }
                            setTimeout(() => { el.dataset.autoSkipping = ''; }, 500); // reset after a bit
                        }, 2000);
                    }
                }
            }
        });
    });

    ['success-modal', 'level-modal'].forEach(id => {
        const m = document.getElementById(id);
        if (m) observer.observe(m, { attributes: true });
    });
});
</script>
`;

for (const file of files) {
    if (file.toLowerCase().startsWith('slide') && file.endsWith('.html')) {
        let content = fs.readFileSync(path.join(dir, file), 'utf-8');
        
        // Move Next Slide button to left
        content = content.replace('class="fixed bottom-4 right-4 ', 'class="fixed bottom-4 left-4 ');
        
        // Inject auto-skip script
        if (!content.includes('// Auto-skip logic for level modals')) {
            content = content.replace('</body>', scriptToInject + '\n</body>');
        }
        
        fs.writeFileSync(path.join(dir, file), content);
    }
}
console.log('Update finished.');
