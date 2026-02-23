import requests
import os

# Make sure audio folder exists
os.makedirs("audio_files", exist_ok=True)

# Read audio links from file
with open("audio_links.txt", "r", encoding="utf-8") as f:
    links = f.read().splitlines()

# Download each audio file
for i, link in enumerate(links):
    try:
        response = requests.get(link)
        filename = f"audio_files/audio_{i}.mp3"
        with open(filename, "wb") as audio_file:
            audio_file.write(response.content)
        print(f"✅ Saved {filename}")
    except Exception as e:
        print(f"❌ Failed to download {link}: {e}")
