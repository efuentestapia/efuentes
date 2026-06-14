# Contribuyendo a BiblicalSoftware

Gracias por tu interés en contribuir a BiblicalSoftware. Este documento proporciona una guía sobre cómo añadir nuevas funcionalidades, modelos o componentes al proyecto.

## Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

- `src/components/`: Contiene todos los componentes React de la aplicación.
- `src/services/`: Contiene los servicios que manejan la lógica de negocio.
- `src/hooks/`: Contiene hooks personalizados de React.
- `src/utils/`: Contiene funciones de utilidad.
- `src/tests/`: Contiene archivos relacionados con pruebas.
- `src/types/`: Contiene definiciones de tipos TypeScript.
- `src/constants/`: Contiene constantes utilizadas en toda la aplicación.
- `src/config/`: Contiene archivos de configuración.

## Añadiendo Nuevas Funcionalidades

1. **Componentes**:
   - Crea un nuevo directorio en `src/components/` para tu componente.
   - Incluye un archivo `index.tsx` para el componente principal.
   - Si es necesario, añade un archivo de estilos (por ejemplo, `ComponentStyles.module.css`).

2. **Servicios**:
   - Añade un nuevo archivo en `src/services/` para la lógica de negocio.
   - Asegúrate de que el servicio sea una clase con métodos estáticos o una instancia singleton.

3. **Hooks**:
   - Añade nuevos hooks personalizados en `src/hooks/`.
   - Nombra los archivos con el prefijo `use`, por ejemplo, `useNewFeature.ts`.

4. **Utilidades**:
   - Añade funciones de utilidad en `src/utils/`.
   - Mantén estas funciones puras y sin efectos secundarios.

5. **Tipos**:
   - Define nuevos tipos o interfaces en `src/types/index.ts`.
   - Para tipos específicos de un componente, considere crear un archivo de tipos en el directorio del componente.

6. **Constantes**:
   - Añade nuevas constantes en `src/constants/index.ts`.

7. **Configuración**:
   - Si tu nueva funcionalidad requiere configuración, añádela en `src/config/appConfig.ts`.

## Añadiendo Nuevos Modelos de IA

1. Actualiza `src/services/aiService.ts` para incluir el nuevo modelo.
2. Si es necesario, crea un nuevo servicio para manejar la lógica específica del modelo.
3. Actualiza los componentes relevantes para utilizar el nuevo modelo.

## Añadiendo Nuevos Componentes

1. Crea un nuevo directorio en `src/components/` para tu componente.
2. Incluye un archivo `index.tsx` para el componente principal.
3. Si es necesario, añade un archivo de estilos (por ejemplo, `ComponentStyles.module.css`).
4. Actualiza `App.tsx` o el componente padre relevante para incluir tu nuevo componente.

## Pruebas

1. Añade pruebas unitarias para nuevas funciones o servicios en `src/tests/`.
2. Para componentes, considera añadir pruebas de integración.

## Documentación

1. Actualiza este archivo (`CONTRIBUTING.md`) si añades nuevas convenciones o patrones.
2. Añade comentarios JSDoc a funciones y componentes para una mejor comprensión del código.

## Control de Versiones

1. Crea una nueva rama para tu funcionalidad: `git checkout -b feature/nueva-funcionalidad`.
2. Haz commits con mensajes descriptivos.
3. Crea un Pull Request cuando tu funcionalidad esté lista para revisión.

Recuerda seguir las mejores prácticas de codificación, mantener un código limpio y bien documentado, y adherirte a los principios SOLID en el diseño de tu código.

