import re
import json

def html_to_jsx(html):
    # Replace class= with className=
    jsx = re.sub(r'\bclass=', 'className=', html)
    # Replace for= with htmlFor=
    jsx = re.sub(r'\bfor=', 'htmlFor=', jsx)
    
    # Simple camelCase replacements for SVG and other attributes
    replacements = {
        'stroke-width': 'strokeWidth',
        'stroke-linecap': 'strokeLinecap',
        'stroke-linejoin': 'strokeLinejoin',
        'fill-rule': 'fillRule',
        'clip-rule': 'clipRule',
        'xmlns:xlink': 'xmlnsXlink',
        'xml:space': 'xmlSpace',
        'tabindex': 'tabIndex',
        'autocomplete': 'autoComplete',
        'autofocus': 'autoFocus',
        'readonly': 'readOnly',
        'maxlength': 'maxLength',
        'datetime': 'dateTime'
    }
    for old, new in replacements.items():
        jsx = re.sub(r'\b' + old + r'=', new + '=', jsx)
        
    # Close empty tags
    empty_tags = ['img', 'input', 'br', 'hr', 'source', 'path']
    for tag in empty_tags:
        # Match <tag ... > but not <tag ... />
        jsx = re.sub(r'(<' + tag + r'[^>]*?(?<!/))>', r'\1 />', jsx)
        
    # Replace style="font-variation-settings: 'FILL' 1;" with style={{fontVariationSettings: "'FILL' 1"}}
    # Doing a very basic regex for this specific string which is common in Material Icons
    jsx = re.sub(r'style="font-variation-settings:\s*\'FILL\'\s*1;?"', r"style={{fontVariationSettings: \"'FILL' 1\"}}", jsx)
    
    # We might have HTML comments <!-- comment -->
    # For JSX, they should be {/* comment */}
    jsx = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', jsx, flags=re.DOTALL)
    
    return jsx

with open('pashu_landing.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

# Extract tailwind config
config_match = re.search(r'tailwind\.config\s*=\s*({.*?});</script>', html_content, re.DOTALL)
if config_match:
    config_str = config_match.group(1)
    # We can try to format it into tailwind.config.js later
    with open('tailwind_extracted.json', 'w', encoding='utf-8') as f:
        f.write(config_str)

# Extract body
body_match = re.search(r'<body[^>]*>(.*?)</body>', html_content, re.DOTALL)
if body_match:
    body_html = body_match.group(1)
    
    # Remove script tags at the end of body if any
    body_html = re.sub(r'<script.*?>.*?</script>', '', body_html, flags=re.DOTALL)
    
    jsx_content = html_to_jsx(body_html)
    
    react_file_content = f"""import React from 'react';
import {{ useNavigate }} from 'react-router-dom';

export default function Landing() {{
  const navigate = useNavigate();
  return (
    <div className="bg-surface font-body-md text-on-surface antialiased overflow-x-hidden">
      {{/* Header mapping to use navigate('/login') */}}
      <div onClick={{() => navigate('/login')}} className="cursor-pointer">
        {{/* Put actual code here, but we will inject the whole body */}}
      </div>
      {jsx_content}
    </div>
  );
}}
"""
    
    with open('Frontent/src/pages/Landing.jsx', 'w', encoding='utf-8') as f:
        f.write(react_file_content)
    print("Successfully converted body to JSX.")
else:
    print("Could not find body tag.")
