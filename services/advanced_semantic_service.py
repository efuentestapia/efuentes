from sklearn.cluster import KMeans
import numpy as np

class AdvancedSemanticService:
    def __init__(self):
        self.transformers_service = OptimizedTransformersService()

    def find_thematic_clusters(self, verses, n_clusters=5):
        self.transformers_service.load_model()
        vectors = [self.transformers_service.semantic_analysis(verse) for verse in verses]
        kmeans = KMeans(n_clusters=n_clusters)
        kmeans.fit(vectors)
        self.transformers_service.unload_model()
        return kmeans.labels_

    def generate_cluster_summaries(self, verses, labels):
        unique_labels = set(labels)
        summaries = {}
        self.transformers_service.load_model()
        for label in unique_labels:
            cluster_verses = [verses[i] for i in range(len(verses)) if labels[i] == label]
            summary_prompt = f"Summarize the theme of these verses:\n{' '.join(cluster_verses[:5])}\nTheme:"
            summary = self.transformers_service.generate_text(summary_prompt, max_length=50)
            summaries[label] = summary
        self.transformers_service.unload_model()
        return summaries

advanced_semantic_service = AdvancedSemanticService()

