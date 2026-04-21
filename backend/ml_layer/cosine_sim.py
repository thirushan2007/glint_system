"""
ML Layer — Cosine Similarity
Computes angular distance between two TF-IDF sparse vectors.
"""
from sklearn.metrics.pairwise import cosine_similarity


def compute_cosine(vec_a, vec_b) -> float:
    """
    Compute cosine similarity between two sparse TF-IDF vectors.

    cosine_similarity returns a 2D matrix; [0][0] extracts the scalar.

    Returns:
        float in [0.0, 1.0]
    """
    score = cosine_similarity(vec_a, vec_b)[0][0]
    return round(float(score), 4)
