import torch
from transformers import AutoTokenizer, AutoModel
from typing import List, Dict, Any
import joblib
from sentence_transformers import SentenceTransformer

class OptimizedTransformersService:
    def __init__(self):
        self.device = torch.device("cpu")  # Usar CPU para compatibilidad con hardware de gama baja
        self.model_name = "distilgpt2"  # Modelo más pequeño y rápido
        self.model = AutoModel.from_pretrained(self.model_name).to(self.device)
        self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
        self.semantic_model = SentenceTransformer('paraphrase-MiniLM-L3-v2', device=self.device)
        self.cache = joblib.Memory(location="./cache", verbose=0)

        # Optimizar modelos
        self.model = torch.quantization.quantize_dynamic(
            self.model, {torch.nn.Linear}, dtype=torch.qint8
        )
        self.semantic_model.model = torch.quantization.quantize_dynamic(
            self.semantic_model.model, {torch.nn.Linear}, dtype=torch.qint8
        )

    @cache.cache
    def generate_text(self, prompt: str, max_length: int = 100) -> str:
        input_ids = self.tokenizer.encode(prompt, return_tensors="pt").to(self.device)
        with torch.no_grad():
            output = self.model.generate(input_ids, max_length=max_length, num_return_sequences=1, 
                                         no_repeat_ngram_size=2, do_sample=True, top_k=50, top_p=0.95)
        return self.tokenizer.decode(output[0], skip_special_tokens=True)

    @cache.cache
    def semantic_analysis(self, text: str) -> torch.Tensor:
        with torch.no_grad():
            embedding = self.semantic_model.encode(text, convert_to_tensor=True)
        return embedding

    def get_recommendations(self, context: str, num_recommendations: int = 3) -> List[str]:
        context_embedding = self.semantic_analysis(context)
        # Implementación simplificada, necesita mejoras
        return [self.generate_text(f"Recommend a Bible passage related to: {context}") for _ in range(num_recommendations)]

    def analyze_passage(self, passage: str) -> Dict[str, Any]:
        embedding = self.semantic_analysis(passage)
        generated_commentary = self.generate_text(f"Analyze the following biblical passage: {passage}")
        return {
            "embedding": embedding.tolist(),
            "commentary": generated_commentary,
            "themes": self.extract_themes(passage),
            "cross_references": self.get_recommendations(passage, num_recommendations=5)
        }

    def extract_themes(self, text: str) -> List[str]:
        themes_text = self.generate_text(f"Extract the main themes from this biblical text: {text}")
        return themes_text.split(", ")

optimized_transformers_service = OptimizedTransformersService()

