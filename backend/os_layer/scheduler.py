"""
OS Layer — Priority-Based Job Scheduler using heapq
Demonstrates OS process scheduling concept.
"""
import heapq


class FileScheduler:
    """
    A min-heap priority queue that models an OS process scheduler.

    Lower priority numbers = higher scheduling precedence (like real-time tasks).
    """

    def __init__(self):
        self._heap: list = []          # heapq min-heap
        self._counter: int = 0         # tie-breaker: FIFO within same priority

    def add_job(self, priority: int, filepath: str) -> None:
        """
        Enqueue a file processing job.

        Args:
            priority (int): Scheduling priority (lower = more urgent).
            filepath (str): Path to the file that should be processed.
        """
        # (priority, counter, filepath) — counter breaks ties keeping FIFO order
        heapq.heappush(self._heap, (priority, self._counter, filepath))
        self._counter += 1

    def get_next(self) -> str:
        """
        Dequeue and return the highest-priority job's filepath.

        Returns:
            filepath (str)

        Raises:
            IndexError if the queue is empty.
        """
        if not self._heap:
            raise IndexError("FileScheduler queue is empty")
        _, _, filepath = heapq.heappop(self._heap)
        return filepath

    def is_empty(self) -> bool:
        return len(self._heap) == 0

    def __len__(self) -> int:
        return len(self._heap)
