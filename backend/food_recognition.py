from PIL import Image
from transformers import pipeline

detector = pipeline("zero-shot-object-detection",
                    model="google/owlvit-base-patch32")

ITEMS = ["rice", "bread", "potato", "dal", "tomato",
         "onion", "egg", "paneer", "roti", "spinach"]

def detect(path):
    image = Image.open(path).convert("RGB")
    results = detector(image, candidate_labels=ITEMS, threshold=0.1)
    found = {}
    for r in results:
        name = r["label"]
        found[name] = max(found.get(name, 0), round(r["score"], 2))
    return found

if __name__ == "__main__":
    print(detect("test.jpg"))
