"""
FastAPI Backend — Main Entry Point
POST /compare  — compare two uploaded text files
GET  /health   — health check
"""
import os
import sys
import uuid
import tempfile

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# Ensure the backend directory itself is on the path
sys.path.insert(0, os.path.dirname(__file__))

import similarity_engine

app = FastAPI(
    title="File Similarity Detection API",
    description="Compare two text files using DAA, OS, and ML techniques",
    version="1.0.0",
)

# ── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/compare")
async def compare(
    file_a: UploadFile = File(..., description="First text file"),
    file_b: UploadFile = File(..., description="Second text file"),
):
    """Compare two text files and return similarity analysis."""

    # Validate file types
    for f in (file_a, file_b):
        if f.content_type and "text" not in f.content_type and not f.filename.endswith(".txt"):
            raise HTTPException(
                status_code=400,
                detail=f"File '{f.filename}' must be a text file.",
            )

    tmp_dir = tempfile.gettempdir()
    uid = uuid.uuid4().hex

    path_a = os.path.join(tmp_dir, f"fsd_{uid}_a.txt")
    path_b = os.path.join(tmp_dir, f"fsd_{uid}_b.txt")

    try:
        # Write uploads to temp files
        content_a = await file_a.read()
        content_b = await file_b.read()

        with open(path_a, "wb") as fa:
            fa.write(content_a)
        with open(path_b, "wb") as fb:
            fb.write(content_b)

        # Run the full similarity pipeline
        result = similarity_engine.run(path_a, path_b)
        return result

    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))

    finally:
        # Clean up temp files
        for p in (path_a, path_b):
            try:
                os.remove(p)
            except OSError:
                pass


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
