with open('Frontent/src/pages/Landing.jsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i in range(len(lines)):
    if '| GOVERNMENT OF INDIA' in lines[i]:
        # Replace entire line
        lines[i] = '          <span className="material-symbols-outlined text-[16px] text-amber-300">account_balance</span> भारत सरकार | GOVERNMENT OF INDIA\n'
    elif 'PashuSahay | ' in lines[i]:
        if 'tracking-tight' not in lines[i] and 'font-bold' not in lines[i]:
            # Replace inner text of line
            lines[i] = '            PashuSahay | पशुसहाय\n'
    elif 'English / ' in lines[i]:
        lines[i] = '          English / हिन्दी\n'

with open('Frontent/src/pages/Landing.jsx', 'w', encoding='utf-8') as f:
    f.writelines(lines)
