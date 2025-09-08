# Arquitectura MVP AI Coach & Labs

## Descripción General
Plataforma educativa profesional que integra IA, laboratorios prácticos, peer-review y conocimiento vivo para transformar teoría en experiencia validada y portafolio real.

## Componentes principales
- **Frontend:** Next.js + TailwindCSS + Firebase
- **Backend:** FastAPI + Firestore + BigQuery + Gemini API + LangChain + LlamaIndex
- **AI Layer:** Gemini para clases, hints y feedback; LangChain/LlamaIndex para indexado y consulta de papers/proyectos
- **Integraciones externas:** arXiv, Semantic Scholar, GitHub trending

## Flujo de datos
1. Usuario se registra y realiza test de habilidades/intereses.
2. IA genera perfil y nivel inicial, entrega recursos y papers.
3. Usuario realiza laboratorio guiado, IA da hints y microlecciones.
4. Peer-review: usuarios revisan proyectos, IA analiza feedback y asigna revisiones.
5. IA recomienda papers y proyectos relevantes según contexto y desempeño.
6. Entregable validado por IA y peers, se genera badge y portafolio dinámico.
7. Ruta de aprendizaje adaptativa según desempeño y nivel.

## Estructura de datos en Firestore
- **users:** perfil, intereses, nivel, testResult, portafolio, badges
- **labs:** entregables, feedback, score, validación
- **peer_reviews:** feedback, reviewerUid, projectId, reviewedAt
- **projects:** ownerUid, tags, nivel, estado
- **papers:** arxivId, título, resumen, url, sugeridoPara

## Seguridad y escalabilidad
- Validaciones estrictas en backend y frontend
- Reglas de acceso en Firestore
- Indexación de colecciones críticas
- Despliegue automatizado con CI/CD y Docker

## Roadmap futuro
- Internacionalización
- Gamificación y recompensas
- Integración con empresas y reclutadores
- Expansión de IA y personalización

---
Para detalles de endpoints y flujos, consulta `/docs/api-spec.md`.
