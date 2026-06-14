# Documentación del Proyecto BiblicalSoftware

## Índice

1. [Introducción](#introducción)
2. [Tecnologías Utilizadas](#tecnologías-utilizadas)
3. [Nuevas Funcionalidades](#nuevas-funcionalidades)
4. [Configuración del Proyecto](#configuración-del-proyecto)
5. [Estructura del Proyecto](#estructura-del-proyecto)
6. [Guías de Uso](#guías-de-uso)
7. [Contribución](#contribución)

## Introducción

BiblicalSoftware es una aplicación de análisis y estudio bíblico que utiliza tecnologías de inteligencia artificial y visualización de datos para proporcionar una experiencia de estudio profunda y enriquecedora.

## Tecnologías Utilizadas

### spaCy

spaCy se utiliza para el procesamiento de lenguaje natural (NLP) en textos bíblicos. Proporciona análisis léxico, morfológico y de entidades nombradas.

Ejemplo de uso:
```python
from src.ai.spaCyService import spaCyService

text = "Jesus wept."
language = "en"
analysis = spaCyService.analyze(text, language)
print(analysis)

