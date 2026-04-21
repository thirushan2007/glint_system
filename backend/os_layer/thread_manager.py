"""
OS Layer — Concurrent File Processing via Threading
Demonstrates OS multithreading / concurrency concepts.
"""
import threading
from .file_reader import read_file_mmap


def process_files_concurrently(path_a: str, path_b: str) -> tuple:
    """
    Read two files concurrently using OS threads.

    Spawns two daemon threads — one per file — joins both and returns
    the decoded text content of each file.

    Returns:
        (text_a: str, text_b: str)
    """
    results = {}
    errors = {}

    def _read(key: str, filepath: str):
        try:
            results[key] = read_file_mmap(filepath)
        except Exception as exc:
            errors[key] = exc
            results[key] = ""

    thread_a = threading.Thread(target=_read, args=("a", path_a), daemon=True)
    thread_b = threading.Thread(target=_read, args=("b", path_b), daemon=True)

    thread_a.start()
    thread_b.start()

    thread_a.join()
    thread_b.join()

    if errors:
        raise RuntimeError(f"File read errors: {errors}")

    return results["a"], results["b"]
