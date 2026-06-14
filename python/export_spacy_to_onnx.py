import spacy
import sys
from spacy_onnx import SpacyOnnx

def export_model(model_name, output_path):
    nlp = spacy.load(model_name)
    spacy_onnx = SpacyOnnx(nlp)
    spacy_onnx.export(output_path)
    print(f"Model {model_name} exported to {output_path}")

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python export_spacy_to_onnx.py <model_name> <output_path>")
        sys.exit(1)
    
    model_name = sys.argv[1]
    output_path = sys.argv[2]
    export_model(model_name, output_path)

