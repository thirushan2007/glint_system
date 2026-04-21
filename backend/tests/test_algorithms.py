"""
Unit Tests — DAA Algorithms and ML Classifier
Run with: pytest tests/ -v
"""
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from algorithms.rabin_karp import rabin_karp
from algorithms.kmp import kmp_search
from algorithms.lcs import lcs_score
from ml_layer.classifier import classify_risk


class TestRabinKarp:
    def test_identical_texts_all_patterns_found(self):
        text = "the cat sat on the mat"
        patterns = ["the cat sat", "cat sat on", "sat on the", "on the mat"]
        result = rabin_karp(text, patterns)
        for p in patterns:
            assert result["results"][p], f"Pattern '{p}' should be found"

    def test_empty_text_returns_empty(self):
        result = rabin_karp("", ["hello world one"])
        assert result["results"]["hello world one"] == []

    def test_no_match(self):
        result = rabin_karp("the quick brown fox", ["slow lazy dog"])
        assert result["results"]["slow lazy dog"] == []

    def test_time_ms_returned(self):
        result = rabin_karp("hello world", ["hello world"])
        assert "time_ms" in result
        assert result["time_ms"] >= 0


class TestKMP:
    def test_known_pattern_correct_index(self):
        result = kmp_search("ababcabab", "abab")
        assert result["indices"] == [0, 5]

    def test_pattern_not_found(self):
        result = kmp_search("hello world", "xyz")
        assert result["indices"] == []

    def test_full_match(self):
        result = kmp_search("abcabc", "abcabc")
        assert result["indices"] == [0]

    def test_time_ms_returned(self):
        result = kmp_search("hello", "ell")
        assert "time_ms" in result


class TestLCS:
    def test_identical_strings_score_one(self):
        score = lcs_score("hello world", "hello world")
        assert score == 1.0

    def test_completely_different_strings_score_zero(self):
        # No shared characters between 'aaa' and 'bbb'
        score = lcs_score("aaa", "bbb")
        assert score == 0.0

    def test_partial_match(self):
        score = lcs_score("abcdef", "ace")
        assert 0.0 < score < 1.0

    def test_empty_string(self):
        score = lcs_score("", "hello")
        assert score == 0.0


class TestClassifier:
    def test_low_risk(self):
        assert classify_risk(0.2) == "Low"

    def test_medium_risk(self):
        assert classify_risk(0.5) == "Medium"

    def test_high_risk(self):
        assert classify_risk(0.8) == "High"

    def test_boundary_low_medium(self):
        assert classify_risk(0.30) == "Medium"

    def test_boundary_medium_high(self):
        assert classify_risk(0.70) == "High"
