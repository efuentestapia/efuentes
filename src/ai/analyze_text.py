import spacy
import sys
import json

def analyze_text(text, language):
    if language == 'en':
        nlp = spacy.load("en_core_web_sm")
    elif language == 'grc':
        nlp = spacy.load("grc_core_news_sm")
    elif language == 'he':
        nlp = spacy.load("he_core_news_sm")
    else:
        raise ValueError(f"Idioma no soportado: {language}")

    doc = nlp(text)
    
    analysis = {
        "tokens": [token.text for token in doc],
        "lemmas": [token.lemma_ for token in doc],
        "pos": [token.pos_ for token in doc],
        "entities": [(ent.text, ent.label_) for ent in doc.ents]
    }
    
    print(json.dumps(analysis))

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Uso: python analyze_text.py <texto> <idioma>")
        sys.exit(1)
    
    text = sys.argv[1]
    language = sys.argv[2]
    
    analyze_text(text, language)

