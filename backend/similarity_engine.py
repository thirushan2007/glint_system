"""
Similarity Engine — Orchestrates all three layers (DAA, OS, ML)
"""
import os
import tempfile

from preprocess import preprocess
from algorithms.rabin_karp import rabin_karp
from algorithms.kmp import kmp_search
from algorithms.lcs import lcs_score
from os_layer.thread_manager import process_files_concurrently
from ml_layer.vectorizer import get_tfidf_vectors
from ml_layer.cosine_sim import compute_cosine
from ml_layer.classifier import classify_risk


def _vocab_overlap(text_a: str, text_b: str) -> float:
    """Compute Jaccard overlap on unique word sets."""
    words_a = set(text_a.split())
    words_b = set(text_b.split())
    if not words_a and not words_b:
        return 0.0
    intersection = words_a & words_b
    union = words_a | words_b
    return round(len(intersection) / len(union), 4)


def _weight_label(match_count: int, total: int) -> str:
    if total == 0:
        return "low"
    ratio = match_count / total
    if ratio >= 0.66:
        return "high"
    elif ratio >= 0.33:
        return "medium"
    return "low"


def run(path_a: str, path_b: str) -> dict:
    """
    Full comparison pipeline:
      1. OS  — read files concurrently via mmap + threading
      2. Pre — clean text, generate shingles
      3. DAA — Rabin-Karp multi-pattern, KMP top-5, LCS score
      4. ML  — TF-IDF vectors, cosine similarity, risk classifier
      5.      — aggregate final score and matched chunks
    """

    # ── STEP 1: OS Layer ─────────────────────────────────────────────────
    raw_a, raw_b = process_files_concurrently(path_a, path_b)

    # ── STEP 2: Preprocessing ────────────────────────────────────────────
    clean_a, shingles_a = preprocess(raw_a)
    clean_b, shingles_b = preprocess(raw_b)

    # ── STEP 3: DAA — Rabin-Karp ─────────────────────────────────────────
    # Use file-A shingles as patterns, search in file-B text
    rk_result = rabin_karp(clean_b, shingles_a)
    rk_matches_dict = rk_result["results"]
    rk_time_ms = rk_result["time_ms"]

    total_shingles = max(len(shingles_a), 1)
    matched_shingles = [p for p, idxs in rk_matches_dict.items() if idxs]
    rk_match_count = len(matched_shingles)
    daa_score = round((rk_match_count / total_shingles) * 100, 2)

    # ── STEP 4: DAA — KMP on top-5 shingles ─────────────────────────────
    top5 = shingles_a[:5]
    kmp_time_ms_total = 0.0
    for shingle in top5:
        kmp_out = kmp_search(clean_b, shingle)
        kmp_time_ms_total += kmp_out["time_ms"]

    # ── STEP 5: DAA — LCS ────────────────────────────────────────────────
    # Run on word-level tokens for meaningful comparison (character LCS is too slow on large docs)
    lcs_words_a = " ".join(clean_a.split()[:500])
    lcs_words_b = " ".join(clean_b.split()[:500])
    lcs = lcs_score(lcs_words_a, lcs_words_b)

    # ── STEP 6: ML — TF-IDF + Cosine ────────────────────────────────────
    vec_a, vec_b = get_tfidf_vectors(clean_a if clean_a else "empty", clean_b if clean_b else "empty")
    ml_cosine = compute_cosine(vec_a, vec_b)

    # ── STEP 7: ML — Risk Classifier ─────────────────────────────────────
    # Classifier uses the final blended score (0–1 scale)
    final_score_01 = 0.6 * (daa_score / 100) + 0.4 * ml_cosine
    risk_label = classify_risk(final_score_01)

    # ── STEP 8/9: Final score ─────────────────────────────────────────────
    final_score = round(0.6 * daa_score + 0.4 * (ml_cosine * 100), 1)

    # ── Vocab overlap ─────────────────────────────────────────────────────
    vocab_overlap = _vocab_overlap(clean_a, clean_b)

    # ── Matched chunks (top 10 matched shingles with weight) ─────────────
    matched_chunks = []
    for shingle in matched_shingles[:10]:
        weight = _weight_label(rk_match_count, total_shingles)
        matched_chunks.append({"text": shingle, "weight": weight})

    return {
        "daa_score": daa_score,
        "ml_cosine": ml_cosine,
        "lcs_score": lcs,
        "final_score": final_score,
        "risk_label": risk_label,
        "matched_chunks": matched_chunks,
        "rk_time_ms": rk_time_ms,
        "kmp_time_ms": round(kmp_time_ms_total, 4),
        "vocab_overlap": vocab_overlap,
    }
