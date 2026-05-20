import json
import re
import os
import string
import math
from collections import Counter
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import nltk

for pkg in ["punkt", "stopwords", "wordnet", "omw-1.4", "punkt_tab"]:
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize

app = Flask(__name__, static_folder="static", template_folder="static", static_url_path="")
CORS(app)

FAQ_PATH = os.path.join(os.path.dirname(__file__), "faqs.json")
with open(FAQ_PATH, "r", encoding="utf-8") as f:
    FAQ_DATA = json.load(f)

lemmatizer = WordNetLemmatizer()

try:
    STOP_WORDS = set(stopwords.words("english"))
except LookupError:
    STOP_WORDS = set()

KEEP_WORDS = {"how", "what", "where", "when", "why", "who", "which", "can", "do", "does", "is", "are"}
STOP_WORDS -= KEEP_WORDS

def preprocess(text: str) -> list[str]:
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    try:
        tokens = word_tokenize(text)
    except Exception:
        tokens = text.split()
    tokens = [t for t in tokens if t not in STOP_WORDS and len(t) > 1]
    tokens = [lemmatizer.lemmatize(t) for t in tokens]
    return tokens

def tokens_to_freq(tokens: list[str]) -> dict[str, int]:
    return Counter(tokens)

FAQ_CORPUS: list[dict] = []
for faq in FAQ_DATA:
    combined = faq["question"] + " " + " ".join(faq["answer"].split()[:15])
    tokens = preprocess(combined)
    FAQ_CORPUS.append(
        {
            "id": faq["id"],
            "question": faq["question"],
            "answer": faq["answer"],
            "tokens": tokens,
            "freq": tokens_to_freq(tokens),
        }
    )

N = len(FAQ_CORPUS)

def compute_idf(corpus: list[dict]) -> dict[str, float]:
    df: dict[str, int] = {}
    for doc in corpus:
        for term in set(doc["tokens"]):
            df[term] = df.get(term, 0) + 1
    idf = {term: math.log((N + 1) / (count + 1)) + 1 for term, count in df.items()}
    return idf

IDF = compute_idf(FAQ_CORPUS)

def tfidf_vector(freq: dict[str, int], idf: dict[str, float]) -> dict[str, float]:
    total = sum(freq.values()) or 1
    return {term: (count / total) * idf.get(term, 1.0) for term, count in freq.items()}

def cosine_similarity(vec_a: dict[str, float], vec_b: dict[str, float]) -> float:
    common = set(vec_a) & set(vec_b)
    if not common:
        return 0.0
    dot = sum(vec_a[t] * vec_b[t] for t in common)
    mag_a = math.sqrt(sum(v * v for v in vec_a.values()))
    mag_b = math.sqrt(sum(v * v for v in vec_b.values()))
    if mag_a == 0 or mag_b == 0:
        return 0.0
    return dot / (mag_a * mag_b)

for doc in FAQ_CORPUS:
    doc["tfidf"] = tfidf_vector(doc["freq"], IDF)

CONFIDENCE_THRESHOLD = 0.10

def find_best_match(user_query: str) -> dict:
    tokens = preprocess(user_query)

    if not tokens:
        return {
            "matched": False,
            "answer": "I didn't quite catch that. Could you rephrase your question?",
            "confidence": 0.0,
            "matched_question": None,
        }

    freq = tokens_to_freq(tokens)
    query_vec = tfidf_vector(freq, IDF)

    scores = []
    for doc in FAQ_CORPUS:
        score = cosine_similarity(query_vec, doc["tfidf"])
        scores.append((score, doc))

    scores.sort(key=lambda x: x[0], reverse=True)
    best_score, best_doc = scores[0]

    if best_score < CONFIDENCE_THRESHOLD:
        return {
            "matched": False,
            "answer": (
                "I'm sorry, I couldn't find a relevant answer to your question. "
                "Please try rephrasing, or contact our support team at support@codealpha.tech."
            ),
            "confidence": round(best_score, 4),
            "matched_question": None,
            "top_suggestions": [
                {"question": d["question"], "score": round(s, 4)}
                for s, d in scores[1:4]
                if s > 0.01
            ],
        }

    return {
        "matched": True,
        "answer": best_doc["answer"],
        "confidence": round(best_score, 4),
        "matched_question": best_doc["question"],
        "faq_id": best_doc["id"],
    }

@app.route("/")
def index():
    return send_from_directory("static", "index.html")

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    user_message = str(data.get("message", "")).strip()

    if not user_message:
        return jsonify({"error": "message field is required"}), 400

    result = find_best_match(user_message)
    result["query"] = user_message
    return jsonify(result)

@app.route("/api/faqs", methods=["GET"])
def get_faqs():
    return jsonify(FAQ_DATA)

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "faq_count": len(FAQ_DATA)})

if __name__ == "__main__":
    print("=" * 60)
    print("  CodeAlpha FAQ Chatbot — Backend Running")
    print(f"  FAQs loaded : {len(FAQ_DATA)}")
    print(f"  Corpus terms: {len(IDF)}")
    print("  Visit       : http://127.0.0.1:5000")
    print("=" * 60)
    app.run(debug=True, host="0.0.0.0", port=5000)
