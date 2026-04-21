"""
Rabin-Karp Multi-Pattern Search (DAA Layer)
Rolling hash with prime base=31, mod=10^9+7
"""
import time


def _build_hash(s: str, base: int, mod: int) -> int:
    h = 0
    for ch in s:
        h = (h * base + ord(ch)) % mod
    return h


def rabin_karp(text: str, patterns: list) -> dict:
    """
    Search for multiple patterns in text using rolling hash.

    Returns:
        {
          "results": { pattern: [start_indices, ...], ... },
          "time_ms": float
        }
    """
    BASE = 31
    MOD = 10 ** 9 + 7

    start = time.perf_counter()

    results = {p: [] for p in patterns}

    n = len(text)

    for pattern in patterns:
        m = len(pattern)
        if m == 0 or m > n:
            continue

        # Precompute base^(m-1) % MOD
        h_pow = pow(BASE, m - 1, MOD)
        pattern_hash = _build_hash(pattern, BASE, MOD)

        # Initial window hash
        window_hash = _build_hash(text[:m], BASE, MOD)

        for i in range(n - m + 1):
            if window_hash == pattern_hash:
                # Verify character by character (handle hash collisions)
                if text[i:i + m] == pattern:
                    results[pattern].append(i)

            if i < n - m:
                # Roll the hash: remove leftmost char, add new char
                window_hash = (
                    (window_hash - ord(text[i]) * h_pow) * BASE
                    + ord(text[i + m])
                ) % MOD

    elapsed_ms = (time.perf_counter() - start) * 1000

    return {"results": results, "time_ms": round(elapsed_ms, 4)}
