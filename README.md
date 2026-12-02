# OmniPulse

Analizador musical en el navegador. Reúne el historial de **Spotify**, **Apple Music**, **YouTube** y **Amazon Music** en un solo panel: gráficas, reloj de 24 horas, artistas, canciones y tarjetas OmniPulsed para compartir.

El análisis ocurre en el propio dispositivo. No hay cuenta de Raw Proyect ni un servidor que guarde el historial. Los datos se quedan en IndexedDB del navegador.

## Dónde usarlo

La herramienta publicada está en Raw Proyect:

- Usarla: [https://rawproyect.xyz/omnipulse](https://rawproyect.xyz/omnipulse)
- Ficha del proyecto: [https://rawproyect.xyz/proyectos/omnipulse](https://rawproyect.xyz/proyectos/omnipulse)
- Portfolio: [https://rawproyect.xyz](https://rawproyect.xyz)

## Qué incluye

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La herramienta completa. Se abre en el navegador, sin instalar nada. |
| `omnipulse-logo.png` | Logo de la aplicación. |
| `netlify.toml` y `_redirects` | Publicación estática, por si se despliega esta carpeta tal cual. |
| `README.md` | Esta explicación. |

Idiomas de la interfaz: español, inglés, alemán y árabe.

## Cómo se usa

1. Abre [rawproyect.xyz/omnipulse](https://rawproyect.xyz/omnipulse).
2. En **Importar datos**, suelta el JSON o CSV de privacidad de cada plataforma, o conecta Spotify y Apple Music si tienes tus propias credenciales de desarrollador.
3. Revisa el resumen, las gráficas y las tarjetas OmniPulsed.
4. En el móvil puedes instalarla como aplicación (PWA).

Las credenciales de Spotify o Apple Music, si se usan, se guardan solo en ese navegador.
