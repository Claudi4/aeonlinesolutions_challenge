# Instrucciones de Despliegue en GitHub Pages

## Pasos para Desplegar el Proyecto

### 1. Subir el código a GitHub

Primero, asegúrate de tener todos los cambios commiteados:

```bash
git add .
git commit -m "Initial commit: Angular 16 form with Bootstrap"
git push origin main
```

### 2. Activar GitHub Pages

1. Ve a tu repositorio en GitHub: https://github.com/Claudi4/aeonlinesolutions_challenge
2. Click en **Settings** (Configuración)
3. En el menú lateral izquierdo, click en **Pages**
4. En la sección **Source**, selecciona **GitHub Actions**

### 3. Deployment Automático

El workflow de GitHub Actions (`.github/workflows/deploy.yml`) se ejecutará automáticamente cada vez que hagas un push a la rama `main`.

El workflow:
- Instala las dependencias
- Compila el proyecto en modo producción
- Despliega los archivos a GitHub Pages

### 4. Verificar el Deployment

Después de hacer push:
1. Ve a la pestaña **Actions** en tu repositorio
2. Verás el workflow en ejecución
3. Espera a que se complete (toma aproximadamente 2-3 minutos)
4. Una vez completado, tu sitio estará disponible en:

```
https://claudi4.github.io/aeonlinesolutions_challenge/
```

### 5. Actualizaciones Futuras

Para actualizar el sitio:
1. Haz los cambios en tu código
2. Commit y push a main:
   ```bash
   git add .
   git commit -m "Descripción de los cambios"
   git push origin main
   ```
3. El deployment se ejecutará automáticamente

## Solución de Problemas

### El sitio no carga correctamente

Si el sitio muestra errores 404 o no carga los recursos:
- Verifica que el `base-href` en `package.json` coincida con el nombre del repositorio
- Asegúrate de que GitHub Pages esté configurado para usar GitHub Actions como source

### El workflow falla

Si el workflow de GitHub Actions falla:
1. Ve a la pestaña **Actions**
2. Click en el workflow fallido
3. Revisa los logs para identificar el error
4. Los errores comunes incluyen:
   - Permisos insuficientes (verifica los permisos del workflow)
   - Errores de compilación (prueba localmente con `npm run build:prod`)

## Comandos Útiles

### Desarrollo Local
```bash
npm start              # Inicia el servidor de desarrollo
```

### Build de Producción
```bash
npm run build:prod     # Compila para producción con base-href correcto
```

### Verificar el Build
```bash
# Después de compilar, puedes servir la carpeta dist localmente:
npx http-server dist/privalia-quote-form -p 8080
```

## Notas Importantes

- El proyecto usa Angular 16
- Bootstrap 5.3.2 está integrado
- El diseño es completamente responsive
- Los archivos se generan en `dist/privalia-quote-form`
- El `base-href` está configurado como `/aeonlinesolutions_challenge/`
