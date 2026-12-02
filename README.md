# GymTracker

App para el móvil: entrenos en casa, plan de dieta y progreso de peso. Funciona sin conexión y se puede instalar en la pantalla de inicio.

**Abrir:** https://fcris37.github.io/gymtracker/

## Instalar en el móvil

- **iPhone (Safari):** abre el enlace → botón Compartir → *Añadir a pantalla de inicio*.
- **Android (Chrome):** abre el enlace → menú ⋮ → *Instalar aplicación* (o *Añadir a pantalla de inicio*).

Los datos se guardan solo en el móvil. En *Progreso → Copia de seguridad* puedes descargarlos y restaurarlos en otro dispositivo.

## Qué hace

- **Entreno:** rutina semanal con modo completo (45 min) y modo cansado (20 min), series que se marcan, descanso con cuenta atrás (vibra y pita al acabar), vídeos de técnica. El entreno a medias se guarda aunque cierres la app.
- **Dieta:** menú semanal; en el día de hoy marcas las comidas hechas y lleva la cuenta de calorías.
- **Historial:** entrenos guardados con series hechas y duración.
- **Progreso:** registro de peso con gráfica, objetivo editable, semanas seguidas entrenando y copia de seguridad.

## Modificar la app

El código está en `app/src/`. Las rutinas están en `app/src/data/workouts.js` y el menú en `app/src/data/diet.js`.

```bash
npm install
npm run dev      # para probar en el ordenador
npm run build    # genera index.html y assets/ en la raíz (lo que publica GitHub Pages)
```

Después de `npm run build`, sube los cambios a `main` y GitHub Pages publica la nueva versión en uno o dos minutos.
