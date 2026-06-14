import spacy

def test_model(model_name, text):
    nlp = spacy.load(model_name)
    doc = nlp(text)
    print(f"\nProbando {model_name}:")
    print(f"Texto: {text}")
    print("Tokens:", [token.text for token in doc])
    print("Lemas:", [token.lemma_ for token in doc])
    print("Etiquetas POS:", [token.pos_ for token in doc])
    print("Entidades nombradas:", [(ent.text, ent.label_) for ent in doc.ents])

# Probar modelo griego
greek_text = "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος."
test_model("grc_core_news_sm", greek_text)

# Probar modelo hebreo
hebrew_text = "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ"
test_model("he_core_news_sm", hebrew_text)

