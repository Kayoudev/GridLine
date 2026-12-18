from fastapi import FastAPI

app = FastAPI(
    title="GridLine API",
    description="Motorsport Race Control & Data Platform",
    version="0.1.0",
)

@app.get("/")
async def root():
    return {
        "name": "GridLine",
        "description": "Motorsport Race Control & Data Platform",
        "version": "0.1.0",
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "online",
        "service": "GridLine",
        "version": "0.1.0",
    }