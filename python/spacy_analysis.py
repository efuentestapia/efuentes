import sys
import json
import spacy

def load_model(language):
    if language == 'en':
        return spacy.load('en_core_web_sm')
    elif language == 'grc':
        return spacy.load('grc_core_news_sm')
    elif language == 'he':
        return spacy.load('he_core_news_sm')
    else:
        raise ValueError(f"Unsupported language: {language}")

def analyze_text(text, language):
    nlp = load_model(language)
    doc = nlp(text)
    
    analysis = {
        'tokens': [{'text': token.text, 'lemma': token.lemma_, 'pos': token.pos_, 'tag': token.tag_} for token in doc],
        'entities': [{'text': ent.text, 'label': ent.label_} for ent in doc.ents],
        'sentences': [sent.text for sent in doc.sents]
    }
    
    return analysis

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python spacy_analysis.py <text> <language>")
        sys.exit(1)
    
    text = sys.argv[1]
    language = sys.argv[2]
    
    result = analyze_text(text, language)
    print(json.dumps(result))

