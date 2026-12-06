from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def read_root():
    return {"Hello": "World"}


@app.get("/search")
async def search_items(q: str):
    return {
        "products": [
            {"id": 1, "name": f"Result for {q}"}
        ]
    }