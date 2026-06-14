from transformers import GPTNeoForCausalLM, GPT2Tokenizer, AutoTokenizer, AutoModel
import torch
from typing import List, Dict
import joblib

class TransformersService:
    def __init__(self):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.model = GPTNeoForCausalLM.from_pretrained("EleutherAI/gpt-neo-125M").to(self.device)
        self.tokenizer = GPT2Tokenizer.from_pretrained("EleutherAI/gpt-neo-125M")
        self.semantic_model = AutoModel.from_pretrained("sentence-transformers/all-MiniLM-L6-v2").to(self.device)
        self.semantic_tokenizer = AutoTokenizer.from_pretrained("sentence-transformers/all-MiniLM-L6-v2")
        self.cache = joblib.Memory(location="./cache", verbose=0)

    @cache.cache
    def generate_text(self, prompt: str, max_length: int = 100) -> str:
        input_ids = self.tokenizer.encode(prompt, return_tensors="pt").to(self.device)
        output = self.model.generate(input_ids, max_length=max_length, num_return_sequences=1, 
                                     no_repeat_ngram_size=3, do_sample=True, top_k=50, top_p=0.95)
        return self.tokenizer.decode(output[0], skip_special_tokens=True)

    @cache.cache
    def semantic_analysis(self, text: str) -> torch.Tensor:
        inputs = self.semantic_tokenizer(text, return_tensors="pt", truncation=True, max_length=512).to(self.device)
        with torch.no_grad():
            outputs = self.semantic_model(**inputs)
        return outputs.last_hidden_state.mean(dim=1).squeeze()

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
        # Implementación simplificada, necesita mejoras
        themes_text = self.generate_text(f"Extract the main themes from this biblical text: {text}")
        return themes_text.split(", ")

transformers_service = TransformersService()

