import spacy
from spacy.language import Language
from spacy.tokens import Doc
from typing import List, Dict, Any
import joblib
import os

class EnhancedNLPService:
    def __init__(self):
        self.nlp_en = spacy.load("en_core_web_sm")
        self.nlp_grc = self.load_custom_model("grc")
        self.nlp_heb = self.load_custom_model("heb")
        self.cache = joblib.Memory(location="./cache", verbose=0)

    def load_custom_model(self, lang: str) -> Language:
        # Cargar modelo personalizado si existe, de lo contrario crear uno nuevo
        model_path = os.path.join("src", "models", f"{lang}_bible_model")
        try:
            return spacy.load(model_path)
        except OSError:
            if lang == "grc":
                return spacy.blank("grc")
            elif lang == "heb":
                return spacy.blank("heb")
            else:
                raise ValueError(f"Unsupported language: {lang}")

    # ... rest of the class implementation remains the same

enhanced_nlp_service = EnhancedNLPService()

