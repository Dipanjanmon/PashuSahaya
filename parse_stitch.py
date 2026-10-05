import json

path = 'C:/Users/dipan/.gemini/antigravity/brain/993c5c75-c879-4cfc-82ab-d95bfdc85fc8/.system_generated/steps/3704/output.txt'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()
    
# Try to parse the standard MCP response which has a 'content' array
try:
    data = json.loads(text)
    if 'content' in data and len(data['content']) > 0:
        actual_json = json.loads(data['content'][0]['text'])
        for p in actual_json.get('projects', []):
            print(f"Project ID: {p.get('name')}, Display: {p.get('displayName')}")
except Exception as e:
    print("Error:", e)
