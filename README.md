# Road2Licencia

Página de estudio para el **examen teórico de la licencia de conducir en Córdoba**: temario explicado, señales, simulador de examen con 4 niveles y tarjetas de repaso.

## Cómo abrirla en tu computadora

Es HTML puro, no hace falta instalar nada. Desde esta carpeta:

```bash
python3 -m http.server 8000
```

y abrí <http://localhost:8000> en el navegador. (También funciona abriendo `index.html` con doble clic.)

## Qué tiene

- **Temario**: 11 temas basados en el *Manual del Conductor* de la Policía Caminera de Córdoba, la *Guía del Buen Conductor* de la Municipalidad de Córdoba, el material de Conducción Consciente y la Ley 24.449.
- **Edecom**: los 11 teóricos del curso virtual de Edecom (Río Cuarto), completos, en una vista de lectura aparte, con simulaciones de examen basadas solo en esos apuntes.
- **Señales**: reglamentarias, preventivas, informativas, transitorias, semáforos y demarcación horizontal.
- **Simulador**: básico (10 preguntas, aprobás con 70%), intermedio (20, 75%), avanzado (25, 80%) y conductor (30, 90%). Temporizador opcional (1 minuto por pregunta). Al terminar, cada error se despliega con la respuesta correcta y el porqué, y podés practicar solo tus errores.
- **Tarjetas**: pregunta adelante, respuesta atrás con animación de giro. Filtro por tema, "ya la sé" / "repasar" y un mazo con tus errores del simulador.

El progreso (mejores notas, tarjetas sabidas) se guarda en el navegador.

## Estructura

- `index.html`, `css/styles.css`
- `js/temario.js`: contenido del temario
- `js/preguntas.js`: banco de preguntas (para agregar una, sumá una fila con el mismo formato)
- `js/edecom.js` e `img/edecom/`: teóricos de Edecom pasados de PDF a texto, con sus figuras
- `js/preguntas-edecom.js`: preguntas de la simulación de Edecom, cada una con la cita del apunte
- `js/senales.js`: señales dibujadas en SVG
- `js/app.js`: navegación, simulador y tarjetas

> Material de estudio personal, no es un sitio oficial. Actualizado a noviembre de 2026 (reforma de la Ley 8.560, Guía de Estudio municipal y trámite en MiDocta). El manual de la Caminera es de 2014: donde la ley cambió (por ejemplo, alcohol cero por la Ley 27.714) está marcado en la página.
