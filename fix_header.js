const fs = require('fs');
let content = fs.readFileSync('Frontent/src/pages/Landing.jsx', 'utf8');
let lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('PashuSahay |')) {
        // Keep the indentation
        const indentMatch = lines[i].match(/^\s*/);
        const indent = indentMatch ? indentMatch[0] : '';
        lines[i] = indent + 'PashuSahay | पशुसहाय';
    }
    if (lines[i].includes('English /')) {
        const indentMatch = lines[i].match(/^\s*/);
        const indent = indentMatch ? indentMatch[0] : '';
        lines[i] = indent + 'English / हिन्दी';
    }
}

fs.writeFileSync('Frontent/src/pages/Landing.jsx', lines.join('\n'));
console.log('Fixed using robust Node script!');
