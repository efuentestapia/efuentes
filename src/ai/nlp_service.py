import spacy
from spacy.language import Language
from spacy.tokens import Doc
from typing import List, Dict, Any

class NLPService:
    def __init__(self):
        self.nlp_en = spacy.load("en_core_web_sm")
        self.nlp_grc = spacy.load("grc_core_web_sm")
        self.nlp_heb = spacy.load("heb_core_web_sm")

    def analyze_text(self, text: str, language: str) -> Doc:
        if language == "en":
            return self.nlp_en(text)
        elif language == "grc":
            return self.nlp_grc(text)
        elif language == "heb":
            return self.nlp_heb(text)
        else:
            raise ValueError(f"Unsupported language: {language}")

    def lexical_analysis(self, doc: Doc) -> List[Dict[str, str]]:
        return [{"text": token.text, "lemma": token.lemma_, "pos": token.pos_} for token in doc]

    def morphological_analysis(self, doc: Doc) -> List[Dict[str, str]]:
        return [{"text": token.text, "morph": str(token.morph)} for token in doc]

    def syntactic_analysis(self, doc: Doc) -> List[Dict[str, str]]:
        return [{"text": token.text, "dep": token.dep_, "head": token.head.text} for token in doc]

    def identify_biblical_references(self, doc: Doc) -> List[Dict[str, str]]:
        # Implementación simplificada, necesita mejoras
        return [{"text": ent.text, "label": ent.label_} for ent in doc.ents if ent.label_ == "BIBLICAL_REF"]

nlp_service = NLPService()

