const fs = require('fs');
const path = require('path');
const dirs = fs.readdirSync(__dirname);

dirs.forEach(f => {
    if (f.startsWith('slide') && f.endsWith('.html') || f.startsWith('Slide') && f.endsWith('.html')) {
        let content = fs.readFileSync(path.join(__dirname, f), 'utf-8');
        
        // Fix single-quoted onclick image parameters
        content = content.replace(/<img[^>]*src=\\'https:\/\/fonts[^>]*2b06_fe0f[^>]*\\'[^\>]*>/g, '<span class=\\"text-xl md:text-3xl\\">⬆️</span>');
        content = content.replace(/<img[^>]*src=\\'https:\/\/fonts[^>]*2b07_fe0f[^>]*\\'[^\>]*>/g, '<span class=\\"text-xl md:text-3xl\\">⬇️</span>');
        content = content.replace(/<img[^>]*src=\\'https:\/\/fonts[^>]*27a1_fe0f[^>]*\\'[^\>]*>/g, '<span class=\\"text-xl md:text-3xl\\">➡️</span>');
        content = content.replace(/<img[^>]*src=\\'https:\/\/fonts[^>]*2b05_fe0f[^>]*\\'[^\>]*>/g, '<span class=\\"text-xl md:text-3xl\\">⬅️</span>');
        content = content.replace(/<img[^>]*src=\\'https:\/\/fonts[^>]*21a9_fe0f[^>]*\\'[^\>]*>/g, '<span class=\\"text-xl md:text-3xl\\">↩️</span>');
        content = content.replace(/<img[^>]*src=\\'https:\/\/fonts[^>]*21aa_fe0f[^>]*\\'[^\>]*>/g, '<span class=\\"text-xl md:text-3xl\\">↪️</span>');
        
        // Also fix the double-quoted versions just in case!
        content = content.replace(/<img[^>]*src="https:\/\/fonts[^>]*2b06_fe0f[^>]*"[^\>]*>/g, '<span class="text-3xl">⬆️</span>');
        content = content.replace(/<img[^>]*src="https:\/\/fonts[^>]*2b07_fe0f[^>]*"[^\>]*>/g, '<span class="text-3xl">⬇️</span>');
        content = content.replace(/<img[^>]*src="https:\/\/fonts[^>]*27a1_fe0f[^>]*"[^\>]*>/g, '<span class="text-3xl">➡️</span>');
        content = content.replace(/<img[^>]*src="https:\/\/fonts[^>]*2b05_fe0f[^>]*"[^\>]*>/g, '<span class="text-3xl">⬅️</span>');
        content = content.replace(/<img[^>]*src="https:\/\/fonts[^>]*21a9_fe0f[^>]*"[^\>]*>/g, '<span class="text-3xl">↩️</span>');
        content = content.replace(/<img[^>]*src="https:\/\/fonts[^>]*21aa_fe0f[^>]*"[^\>]*>/g, '<span class="text-3xl">↪️</span>');

        // Check for literal `<span class="text-3xl">??</span>` and replace it with the proper arrow inside slide 3!
        if(f === 'slide3.html') {
            content = content.replace(/<button class="cmd-btn" onclick="addCommand\('UP', '[^']*'\)">[\s\n]*<span class="text-3xl">\?\?<\/span><\/button>/g, '<button class="cmd-btn" onclick="addCommand(\'UP\', \'<span class=\\\'text-3xl\\\'>⬆️</span>\')"><span class="text-3xl">⬆️</span></button>');
            content = content.replace(/<button class="cmd-btn" onclick="addCommand\('DOWN', '[^']*'\)">[\s\n]*<span class="text-3xl">\?\?<\/span><\/button>/g, '<button class="cmd-btn" onclick="addCommand(\'DOWN\', \'<span class=\\\'text-3xl\\\'>⬇️</span>\')"><span class="text-3xl">⬇️</span></button>');
            content = content.replace(/<button class="cmd-btn" onclick="addCommand\('LEFT', '[^']*'\)">[\s\n]*<span class="text-3xl">\?\?<\/span><\/button>/g, '<button class="cmd-btn" onclick="addCommand(\'LEFT\', \'<span class=\\\'text-3xl\\\'>⬅️</span>\')"><span class="text-3xl">⬅️</span></button>');
            content = content.replace(/<button class="cmd-btn" onclick="addCommand\('RIGHT', '[^']*'\)">[\s\n]*<span class="text-3xl">\?\?<\/span><\/button>/g, '<button class="cmd-btn" onclick="addCommand(\'RIGHT\', \'<span class=\\\'text-3xl\\\'>➡️</span>\')"><span class="text-3xl">➡️</span></button>');
        }
        
        if (f === 'slide4.html') {
             content = content.replace(/<button class="cmd-palette-btn cmd-fwd" onclick="addCommand\('FWD'.*?<\/button>/gs, `<button class="cmd-palette-btn cmd-fwd" onclick="addCommand('FWD', '<span class=\\'text-2xl\\'>⬆️</span>', 'FORWARD')"><span class="text-3xl">⬆️</span><span class="text-xs font-bold text-gray-700 block text-center mt-1">FWD</span></button>`);
             content = content.replace(/<button class="cmd-palette-btn cmd-turn" onclick="addCommand\('LEFT'.*?<\/button>/gs, `<button class="cmd-palette-btn cmd-turn" onclick="addCommand('LEFT', '<span class=\\'text-2xl\\'>↩️</span>', 'LEFT')"><span class="text-3xl">↩️</span><span class="text-xs font-bold text-gray-700 block text-center mt-1">TURN<br>LEFT</span></button>`);
             content = content.replace(/<button class="cmd-palette-btn cmd-turn" onclick="addCommand\('RIGHT'.*?<\/button>/gs, `<button class="cmd-palette-btn cmd-turn" onclick="addCommand('RIGHT', '<span class=\\'text-2xl\\'>↪️</span>', 'RIGHT')"><span class="text-3xl">↪️</span><span class="text-xs font-bold text-gray-700 block text-center mt-1">TURN<br>RIGHT</span></button>`);
        }
        
        if (f === 'slide5.html') {
             content = content.replace(/<button class="cmd-btn" onclick="addCommand\('UP'.*?<\/button>/gs, `<button class="cmd-btn" onclick="addCommand('UP', '<span class=\\'text-3xl\\'>⬆️</span>')"><span class="text-4xl text-white">⬆️</span></button>`);
             content = content.replace(/<button class="cmd-btn" onclick="addCommand\('DOWN'.*?<\/button>/gs, `<button class="cmd-btn" onclick="addCommand('DOWN', '<span class=\\'text-3xl\\'>⬇️</span>')"><span class="text-4xl text-white">⬇️</span></button>`);
             content = content.replace(/<button class="cmd-btn" onclick="addCommand\('LEFT'.*?<\/button>/gs, `<button class="cmd-btn" onclick="addCommand('LEFT', '<span class=\\'text-3xl\\'>⬅️</span>')"><span class="text-4xl text-white">⬅️</span></button>`);
             content = content.replace(/<button class="cmd-btn" onclick="addCommand\('RIGHT'.*?<\/button>/gs, `<button class="cmd-btn" onclick="addCommand('RIGHT', '<span class=\\'text-3xl\\'>➡️</span>')"><span class="text-4xl text-white">➡️</span></button>`);
        }
        
        if (f === 'slide6.html') {
             content = content.replace(/<button class="cmd-palette-btn cmd-fwd" onclick="addCommand\('FWD'.*?<\/button>/gs, `<button class="cmd-palette-btn cmd-fwd" onclick="addCommand('FWD', '<span class=\\'text-2xl\\'>⬆️</span>', 'FORWARD')"><span class="text-2xl">⬆️</span><span class="font-bangers mt-1 text-sm text-gray-700">FWD</span></button>`);
             content = content.replace(/<button class="cmd-palette-btn cmd-turn" onclick="addCommand\('LEFT'.*?<\/button>/gs, `<button class="cmd-palette-btn cmd-turn" onclick="addCommand('LEFT', '<span class=\\'text-2xl\\'>↩️</span>', 'LEFT')"><span class="text-2xl">↩️</span><span class="font-bangers mt-1 text-sm text-gray-700">TURN<br>LEFT</span></button>`);
             content = content.replace(/<button class="cmd-palette-btn cmd-turn" onclick="addCommand\('RIGHT'.*?<\/button>/gs, `<button class="cmd-palette-btn cmd-turn" onclick="addCommand('RIGHT', '<span class=\\'text-2xl\\'>↪️</span>', 'RIGHT')"><span class="text-2xl">↪️</span><span class="font-bangers mt-1 text-sm text-gray-700">TURN<br>RIGHT</span></button>`);
        }
        
        fs.writeFileSync(path.join(__dirname, f), content);
    }
});
console.log("Fixes applied successfully.");
