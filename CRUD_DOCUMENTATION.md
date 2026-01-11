# CRUD Eventos y Asistentes - Angular

Un proyecto completo de Angular 20 que implementa un CRUD para gestionar eventos y registrar asistentes a esos eventos.

## Características

- ✅ **Gestión de Eventos**: Crear, leer, actualizar y eliminar eventos
- ✅ **Gestión de Asistentes**: Registrar asistentes a eventos
- ✅ **Validación de Formularios**: Validación reactiva en todos los formularios
- ✅ **Interfaz Responsiva**: Diseño moderno y adaptable
- ✅ **Navegación**: Sistema de rutas completamente funcional
- ✅ **Servicios**: Inyección de dependencias y gestión de estado con RxJS

## Estructura del Proyecto

```
src/
├── app/
│   ├── data/
│   │   └── models/
│   │       ├── evento.model.ts
│   │       └── asistente.model.ts
│   ├── service/
│   │   ├── EventoService.ts
│   │   └── AsistenteService.ts
│   ├── features/
│   │   ├── evento/
│   │   │   ├── evento-list.component.ts
│   │   │   ├── evento-list.component.html
│   │   │   └── evento-list.component.css
│   │   ├── evento-form/
│   │   │   ├── evento-form.component.ts
│   │   │   ├── evento-form.component.html
│   │   │   └── evento-form.component.css
│   │   ├── asistente/
│   │   │   ├── asistente-list.component.ts
│   │   │   ├── asistente-list.component.html
│   │   │   ├── asistente-form.component.ts
│   │   │   ├── asistente-form.component.html
│   │   │   └── asistente-list.component.css
│   ├── header/
│   ├── footer/
│   ├── content/
│   ├── app.ts (componente raíz)
│   ├── app.routes.ts (definición de rutas)
│   ├── app.config.ts (configuración)
│   └── app.html
├── main.ts
├── index.html
└── styles.css
```

## Instalación

### Requisitos Previos
- Node.js (v18 o superior)
- Angular CLI v20

### Pasos de Instalación

1. **Navega al directorio del proyecto:**
```bash
cd c:\Users\muniv\Desktop\backend\Practica17CM1
```

2. **Instala las dependencias:**
```bash
npm install
```

3. **Inicia el servidor de desarrollo:**
```bash
npm start
```

4. **Abre tu navegador en:**
```
http://localhost:4200
```

## Rutas Disponibles

| Ruta | Descripción |
|------|-------------|
| `/eventos` | Lista de todos los eventos |
| `/evento-form` | Formulario para crear nuevo evento |
| `/evento-form/:id` | Formulario para editar evento |
| `/asistentes` | Lista de todos los asistentes |
| `/asistentes/:id` | Lista de asistentes de un evento específico |
| `/asistente-form/:eventoId` | Formulario para registrar nuevo asistente |
| `/asistente-form/:id/:eventoId` | Formulario para editar asistente |

## Uso

### Gestionar Eventos

1. **Ver Eventos**: Haz clic en "Eventos" en el menú
2. **Crear Evento**: Haz clic en "+ Nuevo Evento"
3. **Editar Evento**: Haz clic en "Editar" en la tarjeta del evento
4. **Eliminar Evento**: Haz clic en "Eliminar" (requiere confirmación)
5. **Ver Asistentes**: Haz clic en "Ver Asistentes" para ver quién está registrado

### Gestionar Asistentes

1. **Ver Asistentes**: Haz clic en "Asistentes" en el menú
2. **Registrar Asistente**: Haz clic en "+ Nuevo Asistente" o desde un evento específico
3. **Editar Asistente**: Haz clic en "Editar" en la tabla
4. **Eliminar Asistente**: Haz clic en "Eliminar" (requiere confirmación)

## Validaciones

### Evento
- **Nombre**: Requerido, mínimo 3 caracteres
- **Descripción**: Requerido, mínimo 10 caracteres
- **Fecha**: Requerida (formato: YYYY-MM-DD)
- **Ubicación**: Requerida
- **Capacidad**: Requerida, mínimo 1

### Asistente
- **Nombre**: Requerido, mínimo 3 caracteres
- **Email**: Requerido, formato válido de email
- **Teléfono**: Requerido, mínimo 7 dígitos
- **Evento**: Debe seleccionar un evento

## Scripts disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Compilar para producción
npm run build

# Ejecutar pruebas unitarias
npm test

# Ver cambios en tiempo real
npm run watch
```

## Tecnologías Utilizadas

- **Angular 20.3.0**: Framework principal
- **TypeScript 5.9.2**: Lenguaje de programación
- **RxJS 7.8.0**: Programación reactiva
- **Angular Forms**: Formularios reactivos
- **Angular Router**: Sistema de rutas
- **CSS3**: Estilos personalizados

## Características Técnicas

### Servicios Implementados
- `EventoService`: Gestiona eventos con almacenamiento en memoria
- `AsistenteService`: Gestiona asistentes con almacenamiento en memoria

### Observables y BehaviorSubject
Los servicios utilizan `BehaviorSubject` para manejar cambios de estado y permitir que los componentes se suscriban a los cambios en los datos.

### Componentes Standalone
Todos los componentes son standalone (sin módulos), lo que es la forma moderna de trabajar en Angular 14+.

### Validación Reactiva
Se utiliza `ReactiveFormsModule` con validadores incorporados y personalizados.

## Próximas Mejoras

- [ ] Integración con API REST backend
- [ ] Base de datos persistente
- [ ] Autenticación de usuarios
- [ ] Paginación en listados
- [ ] Búsqueda y filtros avanzados
- [ ] Exportar datos a PDF/Excel
- [ ] Notificaciones toast
- [ ] Modo oscuro

## Notas Importantes

- Los datos se almacenan en memoria, por lo que se pierden al recargar la página
- Para persistencia, necesitarás conectar a un API backend
- Las validaciones del formulario proporcionan retroalimentación inmediata al usuario
- La interfaz es completamente responsiva y funciona en dispositivos móviles

## Licencia

Este proyecto es de código abierto y disponible para uso educativo y comercial.

## Soporte

Para reportar problemas o sugerir mejoras, por favor contacta al desarrollador.

---

**Última actualización**: Diciembre 2025
