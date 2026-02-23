import requests

def fetch_dataset():
    url = "https://datasets-server.huggingface.co/first-rows"
    params = {
        "dataset": "google/WaxalNLP",
        "config": "ach_asr",
        "split": "train"
    }
    response = requests.get(url, params=params)
    data = response.json()
    return data["rows"]
def get_transcriptions(rows):
    return [row["row"]["transcription"] for row in rows]

def get_audio_links(rows):
    return [row["row"]["audio"][0]["src"] for row in rows if row["row"]["audio"]]
