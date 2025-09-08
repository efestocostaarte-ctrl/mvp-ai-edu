# Documentación de la Landing Page Futurista

## Descripción
Esta landing page está diseñada para una plataforma educativa profesional con estilo tech, moderno y visual. Incluye:
- Fondo animado con gradiente y blur.
- Navbar flotante y minimalista.
- Hero section con CTA destacado y animaciones.
- Cards de beneficios y laboratorios con iconos, imágenes y animaciones.
- Sección de testimonios y partners con soporte para imágenes.
- Espacio para publicidad visual.
- Burbuja flotante para chat IA (frontend listo, sin backend).
- Animaciones suaves en todos los componentes principales.

## Integración de Imágenes
Las imágenes de cards, testimonios y partners deben colocarse en la carpeta `public/img/`.

## Chat IA
La burbuja de chat está lista para integrar icono y lógica de chat con IA, pero actualmente solo es frontend.

## Nota Importante
**El backend para el chat IA y la lógica de interacción aún no ha sido implementado. Esta página es solo frontend y está lista para conectar con el backend cuando se desarrolle.**

## Siguientes pasos sugeridos
- Desarrollar el backend para el chat IA y la integración de datos reales.
- Mejorar la experiencia del chat y conectar con la IA.
- Personalizar imágenes y contenido según la marca.

## Integración adaptativa de laboratorios (Frontend)

La página de laboratorio ahora consulta al backend (`/api/labs/adaptive`) y muestra los laboratorios recomendados por la IA de forma dinámica.

### Formato esperado de respuesta del backend
El endpoint debe devolver un array de objetos:
```json
[
  {
    "title": "Análisis Exploratorio",
    "description": "Explora y visualiza datos reales con herramientas IA.",
    "icon": "FaFlask",
    "img": "/img/exploratorio.png"
  },
  // ...más laboratorios
]
```

### Siguiente paso en el backend
- Implementar el endpoint `/api/labs/adaptive` en FastAPI que reciba el perfil del usuario y genere la ruta/laboratorios recomendados usando IA (Gemini, LangChain, LlamaIndex, etc).
- El backend debe mapear el nombre del icono (`FaFlask`, `FaCheckCircle`, `FaUsers`) y la imagen correspondiente.
- Validar seguridad y autenticación para que cada usuario reciba laboratorios personalizados.
- Documentar el endpoint y el formato de respuesta.

**Nota:** El frontend ya está listo para consumir el endpoint y mostrar los laboratorios adaptativos.

## Modelo de página adaptable para laboratorios con IA

Para robustecer la experiencia y permitir laboratorios personalizados, se recomienda:

1. **Modelo de datos flexible para laboratorios:**
   ```json
   {
     "title": "Nombre del laboratorio",
     "description": "Descripción",
     "icon": "FaFlask",
     "img": "/img/lab.png",
     "steps": ["Paso 1", "Paso 2"],
     "aiPrompt": "Prompt para la IA",
     "resources": [ { "label": "Dataset", "url": "https://..." } ]
   }
   ```

2. **Página dinámica:**
   - Crear `pages/lab/[labId].js` para mostrar cada laboratorio según su ID.
   - Obtener los datos desde el backend (`/api/labs/{labId}`) y renderizar título, descripción, icono, imagen, pasos y recursos.
   - Integrar chat IA para guiar al usuario y adaptar el contenido.

3. **Backend IA:**
   - El backend debe generar laboratorios personalizados y responder a las interacciones del usuario, adaptando el contenido y los pasos según el perfil y resultados.
   - Implementar endpoints REST para obtener laboratorios y responder al chat IA.

**Nota:** El frontend ya está preparado para consumir estos endpoints y mostrar laboratorios adaptativos, solo falta implementar la lógica IA y los endpoints en el backend.

---
