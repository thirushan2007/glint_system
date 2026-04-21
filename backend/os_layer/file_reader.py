"""
OS Layer — Memory-Mapped File I/O
Demonstrates the OS concept of mmap for efficient file reading.
"""
import mmap


def read_file_mmap(filepath: str) -> str:
    """
    Read a file using OS memory-mapped I/O (mmap).

    The mmap object maps the file into virtual address space, allowing
    the OS to page-fault in file data on demand — efficient for large files.

    Returns:
        File contents as a UTF-8 decoded string.
    """
    with open(filepath, "rb") as f:
        # Get file size
        f.seek(0, 2)
        size = f.tell()
        f.seek(0)

        if size == 0:
            return ""

        # Create a read-only memory map
        mm = mmap.mmap(f.fileno(), length=0, access=mmap.ACCESS_READ)
        try:
            data = mm.read()
        finally:
            mm.close()

    return data.decode("utf-8", errors="replace")
