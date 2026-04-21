"""
Preprocessing — Text Cleaning and Shingle Generation
"""
import re
import string


def preprocess(text: str) -> tuple:
    """
    Clean text and generate 3-word shingles.

    Steps:
        1. Lowercase
        2. Remove punctuation
        3. Strip extra whitespace
        4. Tokenise and create overlapping 3-word shingles

    Args:
        text (str): Raw file content

    Returns:
        (clean_text: str, shingles: list[str])
    """
    # Lowercase
    text = text.lower()

    # Remove punctuation
    text = text.translate(str.maketrans("", "", string.punctuation))

    # Collapse multiple whitespace / newlines
    text = re.sub(r"\s+", " ", text).strip()

    # Tokenise
    tokens = text.split()

    # Generate overlapping 3-word shingles
    shingles = []
    for i in range(len(tokens) - 2):
        shingle = f"{tokens[i]} {tokens[i+1]} {tokens[i+2]}"
        shingles.append(shingle)

    return text, shingles
