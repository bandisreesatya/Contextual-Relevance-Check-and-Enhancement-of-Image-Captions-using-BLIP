
from sentence_transformers import SentenceTransformer, util

# Load SBERT model
model = SentenceTransformer("all-MiniLM-L6-v2")

def calculate_similarity(user_caption, ai_caption):

    # Convert both captions into embeddings
    embeddings = model.encode([user_caption, ai_caption])

    # Calculate cosine similarity
    similarity = util.cos_sim(embeddings[0], embeddings[1])

    # Convert score into percentage
    score = float(similarity.item()) * 100

    return round(score, 2)
