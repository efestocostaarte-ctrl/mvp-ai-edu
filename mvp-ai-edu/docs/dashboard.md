# Documentación del Dashboard Futurista

Este dashboard integra funcionalidades avanzadas para la plataforma educativa AI-EDU, combinando gamificación, IA, visualización y comunidad.

## Componentes Clave

- **RankingGlobal**: Muestra el ranking global de usuarios por XP y nivel.
- **RankingLaboratorio**: Ranking específico por laboratorio, mostrando los mejores resultados de cada reto.
- **ForoComunidad**: Espacio para compartir dudas, tips y retos entre usuarios.
- **PostNuevo**: Formulario animado para publicar nuevos mensajes en el foro.
- **XPBadge**: Visualiza el XP ganado en cada laboratorio.
- **PeerReview**: Permite enviar y visualizar revisiones entre pares.

## Animaciones

Todos los componentes principales usan animaciones de entrada y transición con Framer Motion para una experiencia moderna y fluida.

## Estructura de Datos

- **laboratoriosIniciales**: Array con la información de los laboratorios disponibles, datasets, nivel y enlaces.
- **ranking**: Array de usuarios con nombre, XP y nivel para los rankings.
- **posts**: Array de posts del foro, con autor, contenido, etiqueta, fecha y número de respuestas.

## Personalización

- Los rankings y el foro pueden integrarse con backend para datos en tiempo real.
- Las animaciones pueden ajustarse en delay y tipo para mayor dinamismo.

## Ejemplo de Uso

```jsx
<RankingGlobal ranking={rankingGlobal} />
<RankingLaboratorio ranking={rankingLab} />
<PostNuevo onPost={fn} />
<ForoComunidad posts={posts} />
```

## Extensiones y Librerías

- **Framer Motion**: Para animaciones.
- **TailwindCSS**: Para estilos modernos y responsivos.
- **React Icons**: Para iconografía visual.

## Futuras Mejoras

- Integración con backend y Firestore para rankings y foro en tiempo real.
- Animaciones de feedback y logros.
- Visualización de progreso con Chart.js y Power BI.

---

**Última actualización:** 7 de septiembre de 2025
