with open('09_main.py', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace literal backslash followed by double quote with just double quote
content = content.replace('\\"', '"')

with open('09_main.py', 'w', encoding='utf-8') as f:
    f.write(content)
