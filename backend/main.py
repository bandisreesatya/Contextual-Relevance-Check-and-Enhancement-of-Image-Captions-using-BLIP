
from fastapi import FastAPI, UploadFile, File, Form
from PIL import Image
from io import BytesIO

from backend.caption import generate_caption
from backend.similarity import calculate_similarity

app = FastAPI()


@app.get("/")
def home():
    return {"message": "Image Caption Project API is running!"}


@app.post("/compare")
async def compare_caption(
    file: UploadFile = File(...),
    user_caption: str = Form(...)
):
    image_data = await file.read()

    # Convert uploaded image
    image = Image.open(BytesIO(image_data)).convert("RGB")

    # Generate AI caption
    ai_caption = generate_caption(image)

    # Calculate similarity
    similarity_score = calculate_similarity(
        user_caption,
        ai_caption
    )

    return {
        "filename": file.filename,
        "user_caption": user_caption,
        "ai_caption": ai_caption,
        "similarity_score": similarity_score
    }
