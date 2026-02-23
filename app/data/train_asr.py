from datasets import load_dataset
from transformers import pipeline

# Load a pretrained speech-to-text model (Whisper small)
asr = pipeline("automatic-speech-recognition", model="openai/whisper-small")

# Test with one of your downloaded audio files
result = asr("audio_files/audio_0.mp3")
print("Transcription:", result["text"])
