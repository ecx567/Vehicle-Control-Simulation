# Vehicle Control Simulation 🚗✈️🚁🚤🚢

Una aplicación web moderna para la simulación y control de vehículos múltiples, inspirada en Tesla Control. Controla coches, helicópteros, aviones, barcos y cruceros desde una elegante interfaz web de escritorio.

![Version](https://img.shields.io/badge/version-2.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🚀 Características

### Vehículos Disponibles
- **🚗 Tesla Model S** - Control completo de automóvil eléctrico
- **🚁 Bell 407** - Sistema de control de helicóptero
- **✈️ Boeing 787** - Panel de control de avión comercial
- **🚤 Sunseeker 74** - Control de yate deportivo
- **🚢 Quantum Class** - Sistema de control de crucero

### Controles y Funciones

#### 1. Control de Puertas/Cierres 🔒
- Bloqueo/desbloqueo individual de puertas
- Animaciones en tiempo real con SVG animado
- Indicadores visuales del estado (bloqueado/desbloqueado)
- Control independiente por posición (izquierda, derecha, superior, inferior)

#### 2. Estado de Batería 🔋
- Nivel de carga en tiempo real con visualización animada
- Rango estimado de distancia
- Indicador de carga activa
- Gráfico SVG de batería con relleno dinámico
- Temperatura de batería

#### 3. Control de Clima 🌡️
- Modo frío/calor con iconos SVG
- Ajuste de temperatura (16°C - 32°C)
- Temperatura interior y exterior
- Efectos visuales de brillo (glow) según el modo
- Animaciones fluidas de transición

#### 4. Monitor de Sistemas ⚙️
- **Coche**: Presión y temperatura de neumáticos
- **Helicóptero**: RPM de rotores principal y cola
- **Avión**: Empuje y temperatura de motores turbofan
- **Barco**: RPM y temperatura del motor marino
- **Crucero**: Potencia y temperatura de 4 motores

## 🎨 Diseño

### Interfaz Desktop-First
- **Sidebar de navegación** fija con logo, menú interactivo y footer con info del vehículo
- **Header** horizontal con título de sección y estadísticas en tiempo real
- **Área principal** de visualización del vehículo con efectos de fondo
- **Panel de información** lateral derecho con datos detallados del vehículo
- **Modal** de selección de vehículos con overlay y tarjetas animadas
- **Diseño responsive** para escritorio, tablet y móvil

### Paleta de Colores Cibernética
- **Primario**: Cyan eléctrico (#53F9FF) - Accentos principales
- **Secundario**: Púrpura neón (#A855F7) - Gradientes y hover
- **Fondo Principal**: Azul oscuro profundo (#0A0E1A)
- **Fondo Tarjetas**: Azul grisáceo (#1A1F2E)
- **Verde Éxito**: #10B981
- **Rojo Alerta**: #FF5368
- **Texto**: Blanco (#FFFFFF) y gris (#9CA3AF)

### Animaciones Mejoradas ✨
- **Transiciones suaves** con cubic-bezier personalizado
- **Efectos de resplandor (glow)** dinámicos y animados
- **Animaciones de flotación** para vehículos
- **Efectos de shimmer** para estados de carga
- **Transiciones 3D** para cambios de vehículo con flip
- **Bounce effects** en interacciones de usuario
- **Gradientes animados** para elementos de carga
- **Neon glow text** para títulos destacados

## 📁 Estructura del Proyecto

```
Simulacion/
├── index.html              # Estructura principal HTML5 semántica
├── css/
│   ├── styles.css         # Estilos principales (Grid, sidebar, header, etc.)
│   └── animations.css     # Definiciones de keyframes y clases de animación
├── js/
│   ├── app.js            # Lógica principal (gestión de estado, eventos)
│   ├── vehicleController.js  # Control de vehículos y generación SVG
│   └── animations.js     # Controlador centralizado de animaciones
└── README.md             # Documentación completa
```

## 🛠️ Tecnologías

### Frontend Moderno
- **HTML5**: Estructura semántica con Grid CSS
- **CSS3**: 
  - CSS Grid para layout principal de 3 áreas
  - CSS Custom Properties (variables)
  - Animaciones y transiciones avanzadas con cubic-bezier
  - Backdrop filters para efectos de blur
  - Gradientes lineales y radiales
  - Box-shadows múltiples para profundidad
- **JavaScript ES6+**:
  - Módulos ES6 con import/export
  - Clases y POO (Programación Orientada a Objetos)
  - Arrow functions y template literals
  - Event handling moderno con addEventListener
  - Gestión de estado centralizada
  - Destructuring y spread operators
- **SVG**: Gráficos vectoriales inline para vehículos, iconos y efectos

## 🚀 Instalación y Uso

### Método 1: Abrir Directamente
1. **Descargar** o clonar el repositorio
2. **Abrir** `index.html` directamente en un navegador moderno

### Método 2: Servidor Local (Recomendado)

#### Con Python
```powershell
# Python 3.x
python -m http.server 8000
```

#### Con Node.js
```powershell
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar
http-server -p 8000
```

#### Con PHP
```powershell
php -S localhost:8000
```

3. **Abrir** en navegador: `http://localhost:8000`

### Navegación de la Aplicación

1. **Cambiar Vehículo**: 
   - Click en el icono de cuadrícula (🏠) en el sidebar
   - Seleccionar vehículo del modal
   - El vehículo se carga con animación

2. **Navegar Secciones**:
   - 🔒 **Locks**: Control de cerraduras
   - 🔋 **Battery**: Estado de batería
   - 🌡️ **Temp**: Control de clima
   - ⚙️ **Systems**: Monitor de sistemas

3. **Interactuar**:
   - Click en cerraduras para bloquear/desbloquear
   - Ajustar temperatura con botones + / -
   - Cambiar modo de clima (frío/calor)
   - Ver estadísticas en tiempo real

## 💡 Arquitectura Técnica

### Gestión de Estado
```javascript
state = {
    locks: { 
        left: boolean,
        right: boolean,
        bonnet: boolean,
        trunk: boolean
    },
    battery: { 
        level: number,      // Porcentaje 0-100
        range: number,      // km
        charging: boolean,
        timeRemaining: number // minutos
    },
    temperature: { 
        mode: 'cool' | 'heat',
        target: number,     // °C
        inside: number,     // °C
        outside: number     // °C
    },
    systems: {
        // Específico por vehículo
    }
}
```

### Sistema de Animaciones
```javascript
class AnimationController {
    - showLocks(): Animación de cerraduras
    - showBattery(): Animación de batería
    - showTemperature(mode): Animación de clima
    - showSystems(): Animación de sistemas
    - transitionVehicle(): Transición entre vehículos
}
```

### Patrón de Diseño
- **MVC simplificado**: Separación clara entre lógica, vista y datos
- **Módulos ES6**: Código organizado y reutilizable
- **Event-driven**: Arquitectura basada en eventos
- **State management**: Estado centralizado en clase App

## 📱 Responsive Design

### Breakpoints
- **Desktop Large** (1400px+): Layout completo con panel info expandido
- **Desktop** (1200px - 1399px): Layout completo estándar
- **Tablet** (768px - 1199px): Sin sidebar, solo header y main
- **Mobile** (<768px): Layout simplificado sin sidebar ni panel info

### Adaptaciones
- Grid responsive con cambio de columnas
- Sidebar oculto en móvil
- Info panel oculto en tablet/móvil
- Tamaños de fuente y espaciados adaptados
- Modal ocupa 95% del ancho en móvil

## 🎯 Roadmap y Mejoras Futuras

### Fase 1: Gráficos y Assets
- [ ] Integración de SVG externos de alta calidad desde SVG Repo
- [ ] Modelos 3D de vehículos con Three.js
- [ ] Sprites animados para efectos especiales
- [ ] Iconos personalizados para cada vehículo

### Fase 2: Interactividad
- [ ] Sonidos y efectos de audio (motor, puertas, alerts)
- [ ] Modo oscuro/claro con toggle
- [ ] Temas de color personalizables
- [ ] Gestos táctiles para móvil (swipe, pinch)

### Fase 3: Funcionalidad
- [ ] Guardado de preferencias en localStorage
- [ ] Historial de acciones con undo/redo
- [ ] Modo demo automático
- [ ] Integración con API simulada de vehículos

### Fase 4: Expansión
- [ ] Soporte multi-idioma (i18n)
- [ ] PWA (Progressive Web App) con offline support
- [ ] Notificaciones push para alertas
- [ ] Dashboard de análisis y estadísticas

### Fase 5: Avanzado
- [ ] WebGL para renderizado 3D
- [ ] Realidad Aumentada (AR) con WebXR
- [ ] Integración con dispositivos IoT
- [ ] Multiplayer con WebSockets

## 🌐 Compatibilidad de Navegadores

| Navegador | Versión Mínima | Estado |
|-----------|----------------|--------|
| Chrome    | 90+            | ✅ Completo |
| Firefox   | 88+            | ✅ Completo |
| Safari    | 14+            | ✅ Completo |
| Edge      | 90+            | ✅ Completo |
| Opera     | 76+            | ✅ Completo |

### Características Requeridas
- CSS Grid Layout
- CSS Custom Properties
- ES6 Modules
- SVG inline
- Backdrop filter (opcional, mejora visual)

## 🐛 Problemas Conocidos

- Backdrop-filter puede tener bajo rendimiento en algunos navegadores antiguos
- Las animaciones SVG complejas pueden ralentizarse en dispositivos de gama baja
- El modal puede no centrarse correctamente en Safari < 14

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Para contribuir:

1. **Fork** el proyecto
2. **Crea** una rama para tu feature:
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** tus cambios:
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** a la rama:
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Abre** un Pull Request

### Guías de Contribución
- Mantén el código limpio y comentado
- Sigue las convenciones de nombres existentes
- Prueba en múltiples navegadores
- Actualiza la documentación si es necesario
- Añade tests si es posible

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

```
MIT License

Copyright (c) 2024 Vehicle Control Simulation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

## 👨‍💻 Autor y Créditos

### Inspiración
- [Tesla Control](https://github.com/zainwen9/Tesla_Control) - Aplicación Flutter original
- Diseño UI inspirado en interfaces de vehículos eléctricos modernos
- Paleta de colores basada en temas cyberpunk y neon

### Desarrollado Por
- Proyecto educativo de demostración
- Desarrollado con ❤️ para la web moderna

### Agradecimientos
- Comunidad de desarrolladores web
- Recursos de SVG de la comunidad open source
- Inspiración de Tesla, SpaceX y diseño futurista

## 📞 Contacto y Soporte

- **Issues**: Reporta bugs en [GitHub Issues](#)
- **Discussions**: Únete a las discusiones en [GitHub Discussions](#)
- **Email**: support@vehiclecontrol.demo

## 🌟 Showcase

Este proyecto es ideal para:
- **Portfolio** de desarrolladores frontend
- **Práctica** de CSS Grid y animaciones
- **Aprendizaje** de arquitectura JavaScript modular
- **Inspiración** para interfaces de vehículos
- **Base** para proyectos más complejos

---

**⚠️ Disclaimer**: Este es un proyecto de demostración educativa. No está afiliado con Tesla, Inc., Boeing, Bell Helicopter, Sunseeker, Royal Caribbean o cualquier otra marca mencionada. Todos los nombres de marcas y logotipos son propiedad de sus respectivos dueños.

**Made with** ⚡ **HTML**, 🎨 **CSS**, y 🚀 **JavaScript**

---

## 📊 Estadísticas del Proyecto

- **Líneas de código**: ~2000+
- **Archivos**: 7 archivos principales
- **Animaciones**: 20+ keyframes únicos
- **Vehículos**: 5 tipos diferentes
- **Controles**: 4 secciones principales
- **Estados**: Gestión de 15+ propiedades

## 🎓 Aprende Más

### Recursos Relacionados
- [MDN Web Docs - CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [MDN Web Docs - CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [JavaScript.info - Modules](https://javascript.info/modules-intro)
- [SVG Tutorial](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial)

### Tutoriales Recomendados
1. Cómo crear layouts complejos con CSS Grid
2. Animaciones CSS avanzadas con cubic-bezier
3. Módulos ES6 y arquitectura JavaScript
4. SVG inline y manipulación con JavaScript

---

**¿Te gustó el proyecto? ⭐ Dale una estrella en GitHub!**
