from dataset_loader import fetch_dataset, get_transcriptions, get_audio_links

rows = fetch_dataset()
transcriptions = get_transcriptions(rows)
audio_links = get_audio_links(rows)

# Save transcriptions
with open("transcriptions.txt", "w", encoding="utf-8") as f:
    for line in transcriptions:
        f.write(line + "\n")

# Save audio links
with open("audio_links.txt", "w", encoding="utf-8") as f:
    for link in audio_links:
        f.write(link + "\n")

print("✅ Data saved: transcriptions.txt and audio_links.txt")
