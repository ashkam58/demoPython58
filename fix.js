const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/ashka/OneDrive/Desktop/demoSlide';
const files = fs.readdirSync(dir);

const buttonHtml = `\n<button onclick="if(window.parent && window.parent.nextSlide){window.parent.nextSlide();}else{location.reload();}" class="fixed bottom-4 right-4 bg-comic-yellow text-black font-bangers text-xl px-4 py-2 border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-105 z-50 transition-transform" style="z-index: 9999;">Next Slide</button>\n`;

const assetsDir = path.join(dir, 'assets');
const assetFiles = fs.readdirSync(assetsDir).filter(f => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.gif') || f.endsWith('.svg'));
const preloadLinks = assetFiles.map(f => `<link rel="preload" as="image" href="./assets/${f}">`).join('\n    ');

for (const file of files) {
    if (file.toLowerCase().startsWith('slide') && file.endsWith('.html')) {
        let content = fs.readFileSync(path.join(dir, file), 'utf-8');

        // Add button before </body>
        if (!content.includes('>Next Slide</button>')) {
            content = content.replace('</body>', buttonHtml + '</body>');
        }

        // Add setTimeout
        const startFunctions = ['startExperience', 'startApp', 'startStory'];
        let addedTimeout = false;

        if (file.toLowerCase() === 'slide1.html') {
            if (!content.includes('goToPanel(2); }, 2000)')) {
                const tcode = `\n    setTimeout(function() { if(typeof goToPanel === 'function' && document.getElementById('panel-1') && document.getElementById('panel-1').classList.contains('active')) goToPanel(2); }, 2000);\n`;
                content = content.replace('</body>', tcode + '</body>');
                addedTimeout = true;
            }
        } else {
            for (const fn of startFunctions) {
                if (content.includes(`function ${fn}(`) || content.includes(`${fn}(`)) {
                    if (!content.includes(`setTimeout(function() { if(typeof ${fn}`)) {
                        const tcode = `\n    setTimeout(function() { if(typeof ${fn} === 'function') ${fn}(); }, 2000);\n`;
                        if (content.includes('window.onload = () => {')) {
                            content = content.replace('window.onload = () => {', 'window.onload = () => {' + tcode);
                            addedTimeout = true;
                            break;
                        } else if (content.includes('window.onload = function() {')) {
                            content = content.replace('window.onload = function() {', 'window.onload = function() {' + tcode);
                            addedTimeout = true;
                            break;
                        } else {
                            content = content.replace('</body>', tcode + '</body>');
                            addedTimeout = true;
                            break;
                        }
                    } else {
                        addedTimeout = true;
                        break; // Already has timeout
                    }
                }
            }
        }

        fs.writeFileSync(path.join(dir, file), content);
    } else if (file === 'index.html') {
        let content = fs.readFileSync(path.join(dir, file), 'utf-8');
        if (!content.includes('<link rel="preload" as="image"')) {
            content = content.replace('</head>', `    ${preloadLinks}\n</head>`);
            fs.writeFileSync(path.join(dir, file), content);
        }
    }
}
console.log('done');
