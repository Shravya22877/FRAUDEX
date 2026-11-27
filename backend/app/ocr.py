
from io import BytesIO

import numpy as np
from PIL import Image, UnidentifiedImageError
from rapidocr_onnxruntime import RapidOCR


# Initialize OCR engine once when the backend starts.
ocr_engine = RapidOCR()

MAX_IMAGE_SIZE = 5 * 1024 * 1024
ALLOWED_FORMATS = {"PNG", "JPEG", "WEBP"}


def extract_text_from_image(image_bytes: bytes) -> str:
    """
    Extract readable text from an uploaded screenshot.

    Supported formats: PNG, JPG, JPEG and WEBP.
    Maximum upload size: 5 MB.
    """

    if not image_bytes:
        raise ValueError("The uploaded image is empty.")

    if len(image_bytes) > MAX_IMAGE_SIZE:
        raise ValueError("Image must be smaller than 5 MB.")

    try:
        image = Image.open(BytesIO(image_bytes))

        if image.format not in ALLOWED_FORMATS:
            raise ValueError(
                "Only PNG, JPG and WEBP images are supported."
            )

        image.verify()

        # Reopen after verify() before converting the image.
        image = Image.open(BytesIO(image_bytes))
        image = image.convert("RGB")

        image_array = np.asarray(image)

        results, _ = ocr_engine(image_array)

        if not results:
            return ""

        extracted_lines = []

        for item in results:
            if len(item) >= 2 and item[1]:
                extracted_lines.append(str(item[1]))

        return "\n".join(extracted_lines).strip()

    except UnidentifiedImageError:
        raise ValueError("The uploaded file is not a valid image.")

    except ValueError:
        raise

    except Exception as error:
        print("OCR error:", str(error))
        raise RuntimeError(
            "Could not extract text from this image."
        )
