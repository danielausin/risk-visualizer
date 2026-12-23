# Risk Visualizer

Mapa interactivo que enseña cómo se propaga el riesgo entre activos que dependen unos de otros. Relaciona la gestión continua de la exposición (CTEM) con el análisis de riesgos de MAGERIT y PILAR. Es un prototipo hecho con Google AI Studio. **Todos los datos son sintéticos.**

![Valor acumulado de una base de datos](docs/captura.png)

## Problema

Una lista de vulnerabilidades ordenada por gravedad no dice qué arreglar primero. Una base de datos con poco valor propio puede sostener el proceso más importante del negocio.

## Qué hace

- **Valor acumulado:** al pulsar un activo, suma su valor y el de todo lo que depende de él.
- **Repercusión:** al simular una amenaza, marca los activos afectados y el valor en juego.

## Decisiones de diseño

- **Cada activo cuenta una sola vez,** aunque se llegue a él por varios caminos. Sin eso, el valor se inflaría.
- **El cálculo no usa IA.** Recorre el grafo de dependencias y siempre da el mismo resultado.

Sigue el modelo cuantitativo de [MAGERIT, libro III](https://administracionelectronica.gob.es/pae_Home/va/dam/jcr:130c633a-ee11-4e17-9cec-1082ceeac38c/2012_Magerit_v3_libro3_guia-de-tecnicas_es_NIPO_630-12-171-8.pdf), que suma los valores ponderados por el grado de dependencia.

## Cómo ejecutarlo

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Límites

- Todas las dependencias se tratan como totales (grado 1). MAGERIT admite grados intermedios.
- El modelo cualitativo de MAGERIT usa el máximo en vez de la suma; aquí no está implementado.
- La interfaz está en inglés.

## Tecnología

React, TypeScript, Vite y Tailwind CSS.
