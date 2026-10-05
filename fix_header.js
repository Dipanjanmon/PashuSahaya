const fs = require('fs');
let content = fs.readFileSync('Frontent/src/pages/Landing.jsx', 'utf8');
let lines = content.split('\n');

// Find the line index containing "GOVERNMENT OF INDIA"
const govtIdx = lines.findIndex(line => line.includes('GOVERNMENT OF INDIA'));
if (govtIdx !== -1) {
    lines[govtIdx] = '          <span className="material-symbols-outlined text-[16px] text-amber-300">account_balance</span> भारत सरकार | GOVERNMENT OF INDIA';
}

// Find PashuSahay index
const pashuIdx1 = lines.findIndex((line, i) => line.includes('PashuSahay |') && i > govtIdx && i < govtIdx + 50);
if (pashuIdx1 !== -1) {
    lines[pashuIdx1] = '            PashuSahay | पशुसहाय';
}

// Find PashuSahay index 2 (in footer or duplicate)
const pashuIdx2 = lines.findIndex((line, i) => line.includes('PashuSahay |') && i > pashuIdx1);
if (pashuIdx2 !== -1) {
    lines[pashuIdx2] = '            PashuSahay | पशुसहाय';
}

const engIdx = lines.findIndex(line => line.includes('English /'));
if (engIdx !== -1) {
    lines[engIdx] = '          English / हिन्दी';
}

fs.writeFileSync('Frontent/src/pages/Landing.jsx', lines.join('\n'));
console.log('Fixed using Node!');
