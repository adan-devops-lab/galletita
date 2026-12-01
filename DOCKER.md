# 🎂 Galleta de Cumpleaños - Docker

Este proyecto está dockerizado para facilitar su despliegue.

## 📋 Requisitos

- Docker instalado
- Docker Compose (opcional, pero recomendado)

## 🚀 Iniciar el contenedor

### Opción 1: Con Docker Compose (recomendado)

```bash
docker-compose up -d
```

Luego accede a `http://localhost` en tu navegador.

Para detener:
```bash
docker-compose down
```

### Opción 2: Con Docker directamente

#### Construir la imagen:
```bash
docker build -t galleta-cumpleanos .
```

#### Ejecutar el contenedor:
```bash
docker run -d -p 80:80 --name galleta-cumpleanos galleta-cumpleanos
```

Luego accede a `http://localhost` en tu navegador.

Para detener:
```bash
docker stop galleta-cumpleanos
docker rm galleta-cumpleanos
```

## 📁 Estructura del proyecto

```
Birthday/
├── html/
│   ├── galleta.html
│   ├── styles.css
│   └── script.js
├── assets/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   └── 4.png
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── .dockerignore
```

## 🔧 Configuración

- **Servidor web**: Nginx (ligero y rápido)
- **Puerto**: 80
- **Contenedor**: galleta-cumpleanos

## 📝 Notas

- El Dockerfile usa la imagen `nginx:alpine` que es muy ligera (~40MB)
- La configuración de Nginx maneja rutas y cachea assets estáticos
- El proyecto es completamente responsive y funciona en cualquier dispositivo
