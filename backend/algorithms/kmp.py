"""
Knuth-Morris-Pratt (KMP) String Search (DAA Layer)
Builds the LPS (Longest Proper Prefix Suffix) array first, then searches.
"""
import time


def _build_lps(pattern: str) -> list:
    """Build the LPS (failure function) array for KMP."""
    m = len(pattern)
    lps = [0] * m
    length = 0  # Length of previous longest prefix suffix
    i = 1

    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    return lps


def kmp_search(text: str, pattern: str) -> dict:
    """
    Find all occurrences of pattern in text using KMP.

    Returns:
        {
          "indices": [start_index, ...],
          "time_ms": float
        }
    """
    start = time.perf_counter()

    n = len(text)
    m = len(pattern)
    indices = []

    if m == 0 or m > n:
        elapsed_ms = (time.perf_counter() - start) * 1000
        return {"indices": indices, "time_ms": round(elapsed_ms, 4)}

    lps = _build_lps(pattern)

    i = 0  # index for text
    j = 0  # index for pattern

    while i < n:
        if text[i] == pattern[j]:
            i += 1
            j += 1

        if j == m:
            # Pattern found at index i - j
            indices.append(i - j)
            j = lps[j - 1]
        elif i < n and text[i] != pattern[j]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1

    elapsed_ms = (time.perf_counter() - start) * 1000
    return {"indices": indices, "time_ms": round(elapsed_ms, 4)}
