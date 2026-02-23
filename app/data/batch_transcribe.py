import os
from transformers import pipeline

# Load Whisper model
asr = pipeline("automatic-speech-recognition", model="openai/whisper-small")

# Folder with audio files
audio_folder = "audio_files"

# Output file
output_file = "transcriptions_dataset.txt"

with open(output_file, "w", encoding="utf-8") as out:
    for filename in os.listdir(audio_folder):
        if filename.endswith(".mp3"):
            filepath = os.path.join(audio_folder, filename)
            try:
                result = asr(filepath)
                transcription = result["text"]
                out.write(f"{filename}: {transcription}\n")
                print(f"✅ {filename} → {transcription}")
            except Exception as e:
                print(f"❌ Failed {filename}: {e}")

print(f"\nAll transcriptions saved to {output_file}")
