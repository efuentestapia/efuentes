import tensorflow as tf
from transformers import TFAutoModelForSequenceClassification, AutoTokenizer
from datasets import load_dataset
import numpy as np

def load_bible_dataset(language):
    # Esta es una función de ejemplo. En un caso real, cargaríamos nuestro propio dataset de textos bíblicos
    return load_dataset("bible_para", language)

def train_model(language):
    # Cargar el dataset
    dataset = load_bible_dataset(language)
    
    # Cargar el tokenizador y el modelo pre-entrenado
    model_name = "distilbert-base-uncased"  # Podemos cambiar esto según el idioma
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = TFAutoModelForSequenceClassification.from_pretrained(model_name, num_labels=5)  # 5 clases para análisis de sentimientos

    # Tokenizar y preparar el dataset
    def tokenize_function(examples):
        return tokenizer(examples["text"], padding="max_length", truncation=True)

    tokenized_datasets = dataset.map(tokenize_function, batched=True)

    # Preparar el dataset para entrenamiento
    train_dataset = tokenized_datasets["train"].to_tf_dataset(
        columns=["input_ids", "attention_mask"],
        label_cols=["label"],
        shuffle=True,
        batch_size=16,
    )

    # Compilar y entrenar el modelo
    model.compile(optimizer=tf.keras.optimizers.Adam(learning_rate=5e-5),
                  loss=tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True),
                  metrics=['accuracy'])

    model.fit(train_dataset, epochs=3)

    # Guardar el modelo entrenado
    model.save_pretrained(f"models/{language}_sentiment_model")
    tokenizer.save_pretrained(f"models/{language}_sentiment_tokenizer")

    return model, tokenizer

# Entrenar modelos para diferentes idiomas
languages = ['en', 'es', 'grc', 'heb']
for lang in languages:
    print(f"Training model for {lang}")
    train_model(lang)

print("Training complete!")

