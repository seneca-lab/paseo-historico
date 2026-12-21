# Valladolid en el tiempo

Paseo de Historia para 4.º de ESO. Ocho misiones desde la Plaza Mayor hasta la estación de Campo Grande. La guía permite comparar imágenes de archivo con la ciudad actual, tomar notas y preparar el guion de una presentación en equipo.

## Publicación en GitHub Pages

1. Crea un repositorio llamado `paseo-historico` en la cuenta de GitHub que vaya a alojar la guía.
2. Descomprime el ZIP en el ordenador. Sube juntos los siete archivos de su interior mediante **Add file → Upload files** y confirma con **Commit changes**. Comprueba que `index.html` aparece en la raíz de la rama `main`.
3. Abre **Settings → Pages**. En **Build and deployment**, selecciona **Deploy from a branch**. Elige **main** y **/(root)** y pulsa **Save**.
4. Cuando termine la publicación, abre **Visit site**. Comparte con la clase el enlace que se abre. El enlace del repositorio muestra el código.
5. Comprueba desde el móvil que se abren las ocho misiones, los mapas y las fotos de archivo. Para enlazar directamente con la estación, añade `#mision-8` al final de la dirección de la guía.

[Documentación de GitHub Pages sobre la fuente de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Guía del paseo

- **Inicio**. La presentación de grupo se entrega en Classroom. La portada lleva el título, los nombres y el curso. Las ocho diapositivas siguientes llevan una foto original por parada y dos o tres frases de explicación.
- **Recorrido**. Al tocar una parada se abre su misión. Los dos tramos de Google Maps se encuentran en la Acera de Recoletos. Desde cada misión se puede consultar el camino hasta la siguiente.
- **Selfie**. Cada media hora se pide una fotografía con un lugar reconocible. Comprobad la parada propuesta. Si estáis entre dos paradas, indicad la calle. El lugar lo declara el usuario. La aplicación no usa GPS.
- **Guion**. Cada diapositiva incluye una explicación histórica y una pauta de redacción. Los pies de foto se pueden editar tanto en la misión como en el guion. La descarga contiene las pautas y los textos propios. Al copiar se obtienen los títulos y los pies de foto. El cuaderno de texto contiene también las respuestas. Para cambiar de dispositivo guardad una copia JSON y recuperadla en el otro navegador. Esta versión admite las notas de la versión 4 y omite sus campos de identificación.

## Datos y conexión

La guía guarda en este navegador las notas y el progreso. Si borráis los datos del sitio, podéis perderlos. Conservad las ocho fotos del trabajo en el móvil y colocadlas en la presentación. El cuaderno no guarda imágenes.

El selfie de control va por separado. El formulario de Historia, cuando está configurado, se abre en una pestaña independiente. La recepción solo queda confirmada cuando el formulario indica que ha recibido la foto. La opción de guardar una imagen con el lugar y la hora del móvil es local y no la envía. Si falla la red, guardad la copia y seguid las indicaciones del profesor. Mantened todas las fotos y los archivos personales fuera de GitHub.

En el sitio publicado, la pantalla de inicio permite preparar la guía sin conexión si el navegador es compatible. Usad wifi y comprobad el número de imágenes descargadas. El formulario, los mapas y las fuentes externas necesitan internet.

## Mantenimiento

La web estática se abre desde `index.html`. Las misiones están en `datos.js`, la navegación en `app.js` y los estilos en `styles.css`. El archivo `config.js` solo admite la URL pública de la aplicación de Historia. Una URL vacía desactiva el envío. El código de clase pertenece únicamente al servicio privado. Al actualizar la web, incrementa la versión de `sw.js` para renovar la copia almacenada.

## Procedencia de las imágenes


La guía solicita las imágenes a Wikimedia Commons y enlaza las fichas originales. La fotografía del Pasaje Gutiérrez se tomó en 1999. La imagen de 1930 se consulta mediante el enlace adicional de esa misión. Cuando se desconoce la fecha de la toma, la guía lo indica.

| Parada y ficha original | Autoría o colección | Licencia |
| --- | --- | --- |
| [Plaza Mayor](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Plaza_Mayor._Ayuntamiento_-_Valladolid.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [San Benito](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Iglesia_de_San_Benito._Fachada_-_Valladolid_%283%29.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Mercado del Val](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Mercado_del_Val_-_Valladolid.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Pasaje Gutiérrez](https://commons.wikimedia.org/wiki/File:Valladolid_Pasaje_Gutierrez.jpg) | Luis Fernández García | [CC BY-SA 2.5 España](https://creativecommons.org/licenses/by-sa/2.5/es/) |
| [Acera de Recoletos](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Acera_de_Recoletos_-_Valladolid.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Academia de Caballería](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Academia_de_Caballer%C3%ADa._Edificio_antiguo_-_Valladolid.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Campo Grande](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Campo_Grande._Puertas_del_Paseo_del_Pr%C3%ADncipe_-_Valladolid.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Estación de Campo Grande](https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Estaci%C3%B3n_del_Norte_-_Valladolid_%283%29.jpg) | Fundación Joaquín Díaz | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
