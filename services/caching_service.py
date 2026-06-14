from functools import lru_cache

class CachingService:
    @lru_cache(maxsize=1000)
    def cached_generate_text(self, prompt, max_length):
        return transformers_service.generate_text(prompt, max_length)

    @lru_cache(maxsize=1000)
    def cached_semantic_analysis(self, text):
        return transformers_service.semantic_analysis(text)

caching_service = CachingService()

