"""
ML Layer — TF-IDF Vectorisation
Uses scikit-learn TfidfVectorizer to convert texts into sparse feature vectors.
"""
from sklearn.feature_extraction.text import TfidfVectorizer


def get_tfidf_vectors(text_a: str, text_b: str):
    """
    Fit a TF-IDF vectoriser on both documents and return their sparse vectors.

    TF-IDF (Term Frequency — Inverse Document Frequency) weighs each word
    by how often it appears in this document vs. the whole corpus, surfacing
    discriminative terms.

    Returns:
        (vec_a, vec_b) — sparse matrices of shape (1, vocab_size)
    """
    vectorizer = TfidfVectorizer(
        sublinear_tf=True,       # Apply log normalization to TF
        strip_accents="unicode",
        analyzer="word",
        token_pattern=r"\w+",
        ngram_range=(1, 2),      # Include bigrams for better capture
        min_df=1,
    )

    tfidf_matrix = vectorizer.fit_transform([text_a, text_b])
    vec_a = tfidf_matrix[0]
    vec_b = tfidf_matrix[1]

    return vec_a, vec_b
