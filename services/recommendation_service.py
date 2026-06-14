from services.transformers_service import transformers_service

def recommend_related_verses(current_verse):
    prompt = f"Find verses related to: {current_verse}\nRelated verses:"
    related_verses = transformers_service.generate_text(prompt, max_length=100)
    return related_verses.split('\n')

def recommend_study_topics(user_history):
    prompt = f"Based on the user's study history: {user_history}\nRecommend study topics:"
    topics = transformers_service.generate_text(prompt, max_length=150)
    return topics.split(', ')

