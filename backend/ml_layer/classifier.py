"""
ML Layer — Risk Classifier
Threshold-based classifier mapping cosine similarity score to a risk label.
"""


def classify_risk(score: float) -> str:
    """
    Classify plagiarism risk based on combined similarity score (0–1 scale).

    Thresholds:
        < 0.30  → "Low"
        0.30–0.70 → "Medium"
        >= 0.70 → "High"

    Args:
        score (float): Similarity score in [0, 1]

    Returns:
        Risk label string: "Low" | "Medium" | "High"
    """
    if score < 0.30:
        return "Low"
    elif score < 0.70:
        return "Medium"
    else:
        return "High"
