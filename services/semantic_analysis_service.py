from services.transformers_service import transformers_service
import numpy as np

def compare_verses_semantically(verse1, verse2):
    vec1 = transformers_service.semantic_analysis(verse1)
    vec2 = transformers_service.semantic_analysis(verse2)
    similarity = np.dot(vec1, vec2) / (np.linalg.norm(vec1) * np.linalg.norm(vec2))
    return similarity

def find_thematic_clusters(verses):
    vectors = [transformers_service.semantic_analysis(verse) for verse in verses]
    # Implementar clustering (e.g., K-means) aquí
    # Este es un placeholder y necesita ser implementado
    return ["Cluster 1", "Cluster 2", "Cluster 3"]

