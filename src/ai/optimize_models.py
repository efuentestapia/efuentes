import tensorflow as tf
import tensorflow_model_optimization as tfmot

def optimize_model(model_path, output_path):
    # Cargar el modelo
    model = tf.keras.models.load_model(model_path)

    # Aplicar cuantización
    quantized_model = tfmot.quantization.keras.quantize_model(model)

    # Aplicar poda
    pruning_params = {
      'pruning_schedule': tfmot.sparsity.keras.PolynomialDecay(
          initial_sparsity=0.0, final_sparsity=0.5,
          begin_step=0, end_step=1000)
    }
    pruned_model = tfmot.sparsity.keras.prune_low_magnitude(quantized_model, **pruning_params)

    # Compilar el modelo optimizado
    pruned_model.compile(optimizer='adam',
                         loss=tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True),
                         metrics=['accuracy'])

    # Guardar el modelo optimizado
    pruned_model.save(output_path)

    return pruned_model

# Optimizar modelos para diferentes idiomas
languages = ['en', 'es', 'grc', 'heb']
for lang in languages:
    print(f"Optimizing model for {lang}")
    model_path = f"models/{lang}_sentiment_model"
    output_path = f"models/{lang}_sentiment_model_optimized"
    optimize_model(model_path, output_path)

print("Optimization complete!")

