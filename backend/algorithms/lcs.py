"""
Longest Common Subsequence (LCS) — DP approach (DAA Layer)
Returns a normalised 0–1 similarity score.
"""


def lcs_score(text_a: str, text_b: str) -> float:
    """
    Compute LCS length via DP table and normalise by max(len_a, len_b).

    Returns:
        float in [0, 1]
    """
    a = text_a
    b = text_b
    len_a = len(a)
    len_b = len(b)

    if len_a == 0 or len_b == 0:
        return 0.0

    # Use two-row DP to save memory (O(min(len_a, len_b)) space)
    if len_a < len_b:
        a, b = b, a
        len_a, len_b = len_b, len_a

    # dp[j] = LCS length for a[:i] and b[:j]
    prev = [0] * (len_b + 1)
    curr = [0] * (len_b + 1)

    for i in range(1, len_a + 1):
        for j in range(1, len_b + 1):
            if a[i - 1] == b[j - 1]:
                curr[j] = prev[j - 1] + 1
            else:
                curr[j] = max(prev[j], curr[j - 1])
        prev, curr = curr, [0] * (len_b + 1)

    lcs_length = prev[len_b]
    return round(lcs_length / max(len_a, len_b), 4)
