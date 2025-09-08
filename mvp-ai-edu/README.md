# 🚀 MVP AI Edu - Plataforma Educativa Inteligente

## 📌 Visión del Proyecto
**MVP AI Edu** es una plataforma educativa revolucionaria que combina inteligencia artificial, laboratorios prácticos y peer review para crear una experiencia de aprendizaje adaptativa y profesional. Transformamos la teoría en experiencia práctica validada, permitiendo a los usuarios construir portafolios reales y desarrollar habilidades demandadas en el mercado laboral.

## 🎯 Diferenciadores Clave

### 🧠 **IA Adaptativa**
- **Laboratorios personalizados** basados en el nivel y objetivos del usuario
- **Asistente de IA** que guía y da hints contextuales durante el aprendizaje
- **Análisis automático** de entregas con feedback constructivo
- **Rutas de aprendizaje** generadas dinámicamente según el progreso

### 🔬 **Laboratorios Prácticos**
- **Proyectos reales** con impacto medible
- **Tecnologías actuales** (Python, React, AI/ML, Cloud)
- **Datos reales** y casos de uso empresariales
- **Progresión gradual** desde conceptos básicos hasta arquitecturas complejas

### 👥 **Peer Review Inteligente**
- **Sistema de revisión** entre pares con criterios específicos
- **Asignación automática** basada en nivel y experiencia
- **Feedback estructurado** con métricas de calidad
- **Gamificación** con puntos y reconocimientos

### 📊 **Portafolio Dinámico**
- **Proyectos validados** por la comunidad y IA
- **Métricas de impacto** reales y medibles
- **Badges y certificaciones** reconocidas por la industria
- **Networking** con profesionales del sector

## 💡 Valor Generado

### Para Estudiantes
- **Aprendizaje acelerado** con IA personalizada
- **Portafolio profesional** con proyectos reales
- **Red de contactos** en la industria tech
- **Certificaciones** reconocidas por empleadores

### Para la Industria
- **Talento calificado** con habilidades prácticas
- **Proyectos validados** por pares y tecnología
- **Pipeline de reclutamiento** con métricas objetivas
- **Reducción de tiempo** en onboarding de nuevos empleados

### Para la Comunidad
- **Conocimiento compartido** y colaborativo
- **Estándares de calidad** en educación tech
- **Innovación continua** en metodologías de aprendizaje
- **Ecosistema sostenible** de desarrollo profesional

## 🚀 Tecnologías principales
- **Frontend:** Next.js, React, TailwindCSS, Firebase
- **Backend:** Python, FastAPI, Pandas, NumPy
- **IA:** Gemini API, LangChain, LlamaIndex
- **Datos:** Firestore, BigQuery, Cloud Storage
- **Infraestructura:** Google Cloud Run, Firebase Hosting

## ⚙️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+ y npm
- Python 3.9+
- Cuenta de Firebase
- Git

### 1. Clonar el repositorio
```bash
git clone https://github.com/<usuario>/<repositorio>.git
cd mvp-ai-edu
```

### 2. Configurar Frontend
```bash
cd frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp env.example .env.local
# Editar .env.local con tus credenciales de Firebase

# Ejecutar en modo desarrollo
npm run dev
```

### 3. Configurar Backend
```bash
cd backend

# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Ejecutar servidor
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Configurar Firebase
1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Activar Authentication (Email/Password y Google)
3. Activar Firestore Database
4. Obtener credenciales de configuración
5. Actualizar variables de entorno en ambos proyectos

### 5. Verificar instalación
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Documentación API: http://localhost:8000/docs

## 🛠️ Estructura del proyecto
```
/frontend
  /components
  /pages
  /styles
  /utils
  /tests
/backend
  /app
    /routers
    /services
    /models
  /tests
/ai
  /langchain
  /llamaindex
  /prompts
/docs
```

## 🧑‍💻 Contribuir
- Usa ramas: `main`, `dev`, `feature/<nombre>`
- Haz PRs claros y documentados
- Sigue las convenciones de código y documentación

## 📚 Documentación
- `/docs/architecture.md`: arquitectura y flujos
- `/docs/api-spec.md`: endpoints y ejemplos

## 🧪 Testing y Desarrollo

### Frontend Testing
```bash
cd frontend

# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage

# Ejecutar pruebas para CI/CD
npm run test:ci
```

### Backend Testing
```bash
cd backend

# Ejecutar pruebas con pytest
pytest

# Ejecutar con cobertura
pytest --cov=app --cov-report=html

# Ejecutar pruebas específicas
pytest tests/test_auth.py -v
```

### Linting y Formateo
```bash
# Frontend
npm run lint          # Verificar código
npm run lint:fix      # Corregir automáticamente

# Backend
black app/            # Formatear código Python
flake8 app/           # Verificar estilo
isort app/            # Ordenar imports
```

### Scripts de Desarrollo
```bash
# Frontend
npm run dev           # Desarrollo con hot reload
npm run build         # Build de producción
npm run start         # Servidor de producción

# Backend
uvicorn app.main:app --reload    # Desarrollo
uvicorn app.main:app --host 0.0.0.0 --port 8000  # Producción
```

## 🔒 Seguridad
- Validación de inputs y manejo de errores en backend
- Autenticación segura con Firebase Auth
- Sanitización de datos en laboratorios

## 🏁 Despliegue
- Frontend: Firebase Hosting
- Backend: Google Cloud Run (Docker)
- Datos: Firestore, BigQuery, Cloud Storage

## 🧠 Flujos y Funcionalidades Principales

### 1. 🎯 **Onboarding Inteligente**
```
Registro → Test de Habilidades → Análisis IA → Perfil Personalizado → Nivel Inicial
```
- **Registro** con Google/Email y validación de perfil
- **Test adaptativo** de habilidades técnicas y soft skills
- **Análisis de IA** para determinar nivel y áreas de mejora
- **Perfil personalizado** con objetivos y rutas de aprendizaje

### 2. 🔬 **Laboratorios Adaptativos**
```
Selección → IA Personaliza → Trabajo Guiado → Entrega → Feedback → Peer Review
```
- **Catálogo inteligente** de laboratorios filtrados por nivel
- **Contenido adaptativo** que se ajusta al progreso del usuario
- **Asistente de IA** que proporciona hints y guía contextual
- **Feedback automático** con análisis detallado de la entrega
- **Sistema de puntuación** con métricas de calidad y completitud

### 3. 👥 **Peer Review Colaborativo**
```
Asignación Automática → Revisión Estructurada → Feedback Detallado → Gamificación
```
- **Algoritmo de asignación** basado en nivel y experiencia
- **Criterios específicos** para cada tipo de proyecto
- **Interface de revisión** intuitiva con checklists
- **Sistema de puntos** y badges por calidad de feedback
- **Rankings** y reconocimientos comunitarios

### 4. 📊 **Portafolio Dinámico**
```
Proyectos Validados → Métricas de Impacto → Networking → Oportunidades
```
- **Proyectos verificados** por pares y tecnología
- **Métricas reales** de impacto y calidad
- **Perfil profesional** con habilidades certificadas
- **Red de contactos** con profesionales del sector
- **Oportunidades laborales** basadas en perfil y proyectos

### 5. 🎮 **Gamificación y Progresión**
```
XP por Actividades → Niveles de Usuario → Badges Especiales → Reconocimientos
```
- **Sistema de XP** por completar laboratorios y reviews
- **Niveles progresivos** con beneficios desbloqueables
- **Badges especializados** por dominios técnicos
- **Logros únicos** por contribuciones excepcionales
- **Rankings globales** y por categorías

## 🔄 Arquitectura del Sistema

### Frontend (Next.js + React)
- **Componentes modulares** con TailwindCSS y Framer Motion
- **Context API** para estado global y autenticación
- **Custom Hooks** para lógica reutilizable
- **PWA** para experiencia móvil optimizada

### Backend (FastAPI + Python)
- **API RESTful** con documentación automática
- **Servicios especializados** para cada dominio
- **Integración IA** con LangChain y LlamaIndex
- **Base de datos** escalable con Firestore

### IA y Machine Learning
- **Gemini API** para análisis de texto y código
- **LangChain** para procesamiento de lenguaje natural
- **LlamaIndex** para búsqueda semántica y RAG
- **Modelos personalizados** para evaluación de proyectos

## 🖌️ Configuración de TailwindCSS y PostCSS (v4+)

### ⚠️ Problema común con TailwindCSS v4
Si ves el error: *"It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin"*, es porque TailwindCSS v4 cambió la configuración de PostCSS.

### 🔧 Solución paso a paso:

#### 1. Instalar dependencias correctas
```powershell
cd frontend
npm install @tailwindcss/postcss postcss autoprefixer tailwindcss --save-dev
```

#### 2. Configurar `postcss.config.js`
```js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},  // ← Cambio clave: usar @tailwindcss/postcss
    autoprefixer: {},
  },
};
```

#### 3. Configurar `tailwind.config.js` (con animaciones)
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0D0D0D',
        accentPurple: '#8E2DE2',
        accentOrange: '#FF7F50',
        // ... más colores personalizados
      },
      animation: {
        'gradient': 'gradientMove 8s ease-in-out infinite',
        'fade-in': 'fadeIn 1.5s ease',
        // ... más animaciones
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
};
```

#### 4. Importar estilos en `_app.js`
```js
import '../styles/tailwind.css';
// ... resto del código
```

#### 5. Verificar que `styles/tailwind.css` tenga:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Configuración base para modo oscuro */
@layer base {
  html { @apply dark; }
  body { @apply bg-dark text-light font-tech; }
}

/* Animaciones personalizadas */
@layer utilities {
  .animate-gradient { /* ... */ }
  .animate-fade-in { /* ... */ }
  /* ... más animaciones */
}
```

### 🎨 Clases de animación disponibles:
- `animate-gradient`: Gradiente animado para fondos
- `animate-fade-in`: Aparición suave desde abajo
- `animate-glow`: Efecto de brillo pulsante
- `animate-float`: Flotación suave
- `animate-slide-up`: Deslizamiento desde abajo

### 🚀 Comandos de desarrollo:
```powershell
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

### ❓ ¿Por qué ocurrió este error?
TailwindCSS v4 separó el plugin de PostCSS en un paquete independiente (`@tailwindcss/postcss`) para mejorar la modularidad y el rendimiento. Esto requiere actualizar la configuración de PostCSS.

---
¡Construye tu portafolio con IA, laboratorios prácticos y conocimiento vivo!
