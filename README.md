# Mi Primera App

Aplicación móvil híbrida construida con Ionic + Angular. Contiene varias páginas de ejemplo para práctica y demostración: suma de números, traductor simple, tabla de datos, y sección de experiencia.

## Características

- Página `home` con navegación principal.
- Página `sumadora` para sumar números.
- Página `traductor` con funcionalidad básica de traducción.
- Página `tabla` para mostrar datos en una tabla.
- Página `experiencia` para detalles personales o de proyecto.

## Estructura del proyecto (resumen)

- `src/app/` - Código principal de la aplicación.
  - `home/` - Página principal.
  - `sumadora/` - Página suma.
  - `traductor/` - Página traductor.
  - `tabla/` - Página tabla.
  - `experiencia/` - Página experiencia.
- `src/assets/` - Recursos estáticos.
- `src/environments/` - Configuración de entornos.

## Requisitos

- Node.js (recomendado LTS)
- npm o yarn
- Ionic CLI (opcional pero recomendado)

## Instalación

1. Clonar el repositorio:

```bash
git clone <URL-del-repositorio>
cd mi-primera-app
```

2. Instalar dependencias:

```bash
npm install
# o
# yarn install
```

## Ejecución en desarrollo

Inicia la app en modo desarrollo (servidor local):

```bash
npm run ionic:serve
# o
ionic serve
```

Luego abre http://localhost:8100 en tu navegador o usa el emulador/dispositivo con Capacitor.

## Construir para producción

```bash
npm run build
# o
ionic build
```

Para integrarlo con Capacitor y generar builds nativas:

```bash
npx cap add android
npx cap add ios
npx cap copy
npx cap open android
```



