file_path = r"C:\Users\ambad\.gemini\antigravity-ide\brain\36a2bffc-74f6-4c7c-9bba-3e4792e1ee0b\.system_generated\steps\433\content.md"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Filter content to keep only ascii
content_ascii = content.encode('ascii', errors='ignore').decode('ascii')
print(content_ascii[7000:])
