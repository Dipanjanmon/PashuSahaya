with open('Frontent/src/pages/Landing.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

import re

# Fix nav bar jumping
text = re.sub(r'<nav className="([^"]*?)hover:shadow-md hover:-translate-y-0.5 transition-all duration-300([^"]*?)">', r'<nav className="\1\2">', text)

# Fix ticker ribbon jumping
text = re.sub(r'<div className="w-full bg-\[#FEF3C7\]([^"]*?)hover:shadow-md hover:-translate-y-0.5 transition-all duration-300([^"]*?)">', r'<div className="w-full bg-[#FEF3C7]\1\2">', text)

with open('Frontent/src/pages/Landing.jsx', 'w', encoding='utf-8') as f:
    f.write(text)
print('Fixed bouncing nav bar!')
