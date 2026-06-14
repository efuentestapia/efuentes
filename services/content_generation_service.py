from services.transformers_service import transformers_service

def generate_commentary(verse, context):
    prompt = f"Verse: {verse}\nContext: {context}\nCommentary:"
    commentary = transformers_service.generate_text(prompt, max_length=200)
    return commentary

def generate_study_questions(passage):
    prompt = f"Generate study questions for the following Bible passage:\n{passage}\nQuestions:"
    questions = transformers_service.generate_text(prompt, max_length=150)
    return questions

