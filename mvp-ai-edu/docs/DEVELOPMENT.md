# Guía de Desarrollo - MVP AI Edu

## 🏗️ Arquitectura del Sistema

### Frontend (Next.js + React)
```
frontend/
├── components/           # Componentes reutilizables
│   ├── common/          # Componentes base (Button, LoadingSpinner, etc.)
│   ├── Navbar.js        # Navegación principal
│   ├── Footer.js        # Pie de página
│   └── LabCard.js       # Tarjeta de laboratorio
├── contexts/            # Context API para estado global
│   └── AuthContext.js   # Contexto de autenticación
├── hooks/               # Custom hooks
│   ├── useLabs.js       # Hook para laboratorios
│   └── useLabChat.js    # Hook para chat de IA
├── pages/               # Páginas de Next.js
│   ├── _app.js          # App principal con providers
│   ├── index.js         # Landing page
│   ├── login.js         # Autenticación
│   ├── lab.js           # Lista de laboratorios
│   └── lab/[labId].js   # Detalle de laboratorio
├── services/            # Servicios de API
│   └── api.js           # Cliente HTTP
├── styles/              # Estilos globales
│   └── tailwind.css     # Configuración de TailwindCSS
├── utils/               # Utilidades
│   ├── firebase.js      # Configuración Firebase
│   └── cn.js            # Helper para clases CSS
└── tests/               # Pruebas unitarias
    ├── components/      # Tests de componentes
    ├── hooks/           # Tests de hooks
    └── pages/           # Tests de páginas
```

### Backend (FastAPI + Python)
```
backend/
├── app/
│   ├── core/            # Configuración central
│   │   └── config.py    # Variables de entorno
│   ├── models/          # Modelos Pydantic
│   │   ├── user.py      # Modelos de usuario
│   │   ├── lab.py       # Modelos de laboratorio
│   │   └── peer_review.py # Modelos de peer review
│   ├── routers/         # Endpoints de API
│   │   ├── auth.py      # Autenticación
│   │   ├── lab.py       # Laboratorios
│   │   ├── peer_review.py # Peer review
│   │   └── portfolio.py # Portafolio
│   ├── services/        # Lógica de negocio
│   │   ├── auth_service.py # Servicio de auth
│   │   └── lab_service.py  # Servicio de labs
│   ├── main.py          # Aplicación principal
│   └── tests/           # Pruebas del backend
└── requirements.txt     # Dependencias Python
```

## 🔄 Flujo de Datos

### 1. Autenticación
```
Usuario → Firebase Auth → Token JWT → Context API → Componentes
```

### 2. Laboratorios
```
Frontend → API Service → FastAPI → Firestore → Respuesta → UI
```

### 3. Chat con IA
```
Usuario → useLabChat → API Service → FastAPI → Gemini API → Respuesta
```

## 🎨 Sistema de Diseño

### Colores
- **Dark**: `#0D0D0D` - Fondo principal
- **Accent Purple**: `#8E2DE2` - Color primario
- **Accent Orange**: `#FF7F50` - Color secundario
- **Accent Red**: `#FF4C4C` - Errores/alertas
- **Accent Blue**: `#00CFFF` - Información
- **Accent Green**: `#00FFB2` - Éxito

### Tipografías
- **Tech**: JetBrains Mono - Código y elementos técnicos
- **Sans**: Inter - Texto general

### Componentes Base
- **Button**: Variantes (primary, secondary, danger, ghost)
- **LoadingSpinner**: Estados de carga
- **ErrorBoundary**: Manejo de errores
- **LabCard**: Tarjetas de laboratorio

## 🧪 Testing Strategy

### Frontend Testing
- **Unit Tests**: Componentes individuales
- **Integration Tests**: Hooks y contextos
- **E2E Tests**: Flujos completos (futuro)

### Backend Testing
- **Unit Tests**: Servicios y modelos
- **Integration Tests**: Endpoints de API
- **Database Tests**: Operaciones de Firestore

## 🚀 Mejores Prácticas

### Frontend
1. **Componentes**: Reutilizables y con props tipadas
2. **Hooks**: Lógica de negocio separada
3. **Context**: Estado global mínimo
4. **Error Handling**: Error boundaries y try/catch
5. **Performance**: Lazy loading y memoización

### Backend
1. **Validación**: Pydantic schemas
2. **Error Handling**: Exception handlers globales
3. **Seguridad**: Autenticación JWT
4. **Documentación**: OpenAPI/Swagger
5. **Testing**: Cobertura > 70%

## 🔧 Herramientas de Desarrollo

### Frontend
- **Next.js**: Framework React
- **TailwindCSS**: Estilos utilitarios
- **Jest**: Testing framework
- **React Testing Library**: Testing de componentes
- **ESLint**: Linting de código

### Backend
- **FastAPI**: Framework web
- **Pydantic**: Validación de datos
- **Firebase Admin**: SDK para Python
- **Pytest**: Testing framework
- **Black**: Formateo de código

## 📦 Despliegue

### Desarrollo Local
```bash
# Frontend
npm run dev

# Backend
uvicorn app.main:app --reload
```

### Producción
- **Frontend**: Vercel/Netlify
- **Backend**: Google Cloud Run
- **Base de datos**: Firestore
- **CDN**: Firebase Hosting

## 🐛 Debugging

### Frontend
- React DevTools
- Next.js DevTools
- Browser DevTools
- Console logs

### Backend
- FastAPI Debug Mode
- Python Debugger (pdb)
- Logging con Python
- Firestore Console

## 📈 Monitoreo

### Métricas a seguir
- Tiempo de respuesta de API
- Errores de frontend/backend
- Uso de laboratorios
- Satisfacción del usuario
- Performance de la aplicación

