/* ARTÍCULOS DE LA REVISTA ÉTER 
con id, seccion que identifica la categoriía que pertenece, titulo del articulo, imagen, alt que se trata de la descipcion  alternativa de la imagen,
resumen del articulo, autor, fecha de publicacion, etiquetas y secciones que son apartadps que forman el cuerpo del articulo*/

const ARTICULOS = [

    /* ======================================================================================
       MODA
       Articulo relacionados con tendencias, prendas, estilos y moda sostenible
       ===================================================================================== */

    {
        id: 'sastreria-oversize',
        seccion: 'moda',
        titulo: 'La elegancia de la sastrería oversize',
        imagen: '../images/moda1.jpg',
        alt: 'Americana oversize de color gris',
        resumen: 'Americanas amplias, pantalones fluidos y nuevas proporciones: una manera de vestir con libertad sin renunciar a la elegancia.',
        autor: 'Redacción ÉTER',
        fecha: '2026-12-03',
        etiquetas: ['tendencias', 'consejos'],
        secciones: [
            {
                titulo: 'El equilibrio de las proporciones',
                parrafos: [
                    'Una americana de hombros amplios puede transformar un conjunto sencillo. La gracia de la sastrería oversize está en encontrar un equilibrio entre el volumen de la prenda y el resto de la silueta.',
                    'Combinar una chaqueta holgada con un pantalón recto o una camiseta ajustada permite crear contraste sin perder comodidad.'
                ]
            },
            {
                titulo: 'Una paleta que funciona',
                parrafos: [
                    'El gris, el negro y el marrón ofrecen una base versátil para experimentar con distintos tejidos. Una camisa blanca o un accesorio de color intenso pueden romper la uniformidad del conjunto.'
                ]
            },
            {
                titulo: 'Del trabajo al fin de semana',
                parrafos: [
                    'La misma americana puede acompañar unos mocasines durante el día y unas zapatillas el sábado. Cambiar los complementos permite aprovechar una prenda en situaciones muy diferentes.'
                ]
            }
        ]
    },

    {
        id: 'moda-circular',
        seccion: 'moda',
        titulo: 'Moda circular: vestir mejor comprando menos',
        imagen: '../images/moda2.jpg',
        alt: 'Persona usando ropa de segunda mano',
        resumen: 'Descubre cómo dar una segunda vida a tu ropa y construir un armario más consciente, personal y duradero.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-29',
        etiquetas: ['sostenibilidad', 'consejos'],
        secciones: [
            {
                titulo: 'Redescubrir el armario',
                parrafos: [
                    'Antes de comprar una prenda nueva, merece la pena revisar lo que ya tenemos. Una camisa olvidada puede adquirir otro carácter al combinarla con un cinturón, una falda o una chaqueta diferente.',
                    'Fotografiar los conjuntos que más nos gustan ayuda a recordar combinaciones y reduce la sensación de no tener nada que ponerse.'
                ]
            },
            {
                titulo: 'La segunda mano como alternativa',
                parrafos: [
                    'Las tiendas de segunda mano permiten descubrir piezas que no siempre aparecen en las colecciones actuales. Revisar las costuras, las manchas y el estado del tejido ayuda a elegir prendas que todavía puedan acompañarnos durante mucho tiempo.'
                ]
            },
            {
                titulo: 'Cuidar antes de sustituir',
                parrafos: [
                    'Reparar un botón, ajustar un bajo o seguir las instrucciones de lavado son pequeños gestos que pueden prolongar la vida de la ropa. La sostenibilidad también empieza en esos hábitos cotidianos.'
                ]
            }
        ]
    },

    {
        id: 'colores-invierno',
        seccion: 'moda',
        titulo: 'Burdeos, chocolate y gris: una paleta para el invierno',
        imagen: '../images/moda3.jpg',
        alt: 'Persona usando ropa de invierno en tonos oscuros',
        resumen: 'Tres colores, múltiples combinaciones y una invitación a explorar las texturas de la temporada fría.',
        autor: 'Redacción ÉTER',
        fecha: '2026-12-01',
        etiquetas: ['tendencias', 'consejos'],
        secciones: [
            {
                titulo: 'El burdeos como protagonista',
                parrafos: [
                    'Un bolso burdeos o un jersey de punto en este tono aporta profundidad a un conjunto neutro. Es una alternativa interesante al negro cuando buscamos un detalle expresivo sin utilizar colores demasiado brillantes.'
                ]
            },
            {
                titulo: 'La calidez del chocolate',
                parrafos: [
                    'El marrón chocolate combina especialmente bien con prendas de color crema y beige. Los acabados de ante, lana o pana ofrecen distintas maneras de incorporar esa sensación de calidez a un mismo conjunto.'
                ]
            },
            {
                titulo: 'El gris como punto de unión',
                parrafos: [
                    'Un abrigo gris permite reunir las otras dos tonalidades sin competir con ellas. Para quienes prefieren una estética minimalista, combinar diferentes intensidades de gris también crea un conjunto interesante sin necesidad de estampados.',
                    'Más que seguir una regla, se trata de descubrir qué colores nos hacen sentir cómodos y representan mejor nuestro estilo.'
                ]
            }
        ]
    },


    /* ===================================================================================
       BELLEZA
       Articulos sobre maquillaje, cuidado personal y rutinas de belleza
       ================================================================================= */

    {
        id: 'maquillaje-monocromo',
        seccion: 'belleza',
        titulo: 'Maquillaje monocromo: un color, infinitas posibilidades',
        imagen: '../images/belleza1.jpg',
        alt: 'Persona aplicando maquillaje monocromo',
        resumen: 'Una propuesta sencilla para armonizar labios, mejillas y párpados con una misma familia de colores.',
        autor: 'Redacción ÉTER',
        fecha: '2026-12-04',
        etiquetas: ['maquillaje', 'tendencias', 'consejos'],
        secciones: [
            {
                titulo: 'La belleza de la sencillez',
                parrafos: [
                    'El maquillaje monocromo parte de una idea muy simple: repetir una familia de tonos en distintas zonas del rostro. Un rosa suave, un melocotón o un terracota pueden convertirse en el hilo conductor de todo el maquillaje.',
                    'No es necesario que todos los productos tengan exactamente el mismo color. Las pequeñas diferencias de intensidad aportan profundidad y mantienen la armonía visual.'
                ]
            },
            {
                titulo: 'Jugar con los acabados',
                parrafos: [
                    'Un colorete en crema, una sombra satinada y un labial mate pueden compartir tonalidad y ofrecer resultados diferentes. Conviene utilizar cada cosmético únicamente en las zonas para las que está formulado, especialmente alrededor de los ojos.'
                ]
            },
            {
                titulo: 'Un maquillaje para cada ocasión',
                parrafos: [
                    'Durante el día podemos elegir colores suaves y difuminados. Para una ocasión especial, intensificar el labial o añadir un acabado luminoso permite reinterpretar la misma idea sin empezar de cero.'
                ]
            }
        ]
    },

    {
        id: 'piel-invierno',
        seccion: 'belleza',
        titulo: 'El ritual de belleza que acompaña al invierno',
        imagen: '../images/belleza2.jpg',
        alt: 'Persona cuidando su piel en invierno',
        resumen: 'Menos pasos y más atención a los pequeños hábitos de cuidado personal durante los meses fríos.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-30',
        etiquetas: ['piel', 'bienestar', 'consejos'],
        secciones: [
            {
                titulo: 'Simplificar la rutina',
                parrafos: [
                    'El invierno invita a revisar los productos que utilizamos a diario. En lugar de llenar el baño de novedades, podemos prestar atención a cómo responde nuestra piel a una limpieza suave y a una crema hidratante adecuada.',
                    'Lavarse con agua tibia y evitar frotar con fuerza son pequeños hábitos que ayudan a mantener una rutina confortable.'
                ]
            },
            {
                titulo: 'Un neceser más práctico',
                parrafos: [
                    'Organizar los productos por frecuencia de uso permite ahorrar tiempo cada mañana. Un bálsamo labial, una crema de manos y los cosméticos habituales pueden formar un pequeño neceser para llevar fuera de casa.'
                ]
            },
            {
                titulo: 'Escuchar las necesidades de la piel',
                parrafos: [
                    'No todas las pieles necesitan lo mismo. La constancia y la tolerancia de los productos importan más que acumular pasos. La protección solar sigue siendo relevante en invierno; si aparece una irritación persistente, conviene consultar a un profesional sanitario.'
                ]
            }
        ]
    },

    {
        id: 'maquillaje-natural',
        seccion: 'belleza',
        titulo: 'Menos es más: el arte del maquillaje natural',
        imagen: '../images/belleza3.jpg',
        alt: 'Persona usando maquillaje natural',
        resumen: 'Texturas ligeras, tonos suaves y pequeños detalles para crear un maquillaje cotidiano con personalidad.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-26',
        etiquetas: ['maquillaje', 'piel', 'consejos'],
        secciones: [
            {
                titulo: 'Una base que deja respirar al estilo',
                parrafos: [
                    'El maquillaje natural no consiste en ocultar todos los rasgos del rostro, sino en destacar aquellos que nos gustan. Una cobertura ligera o un poco de corrector pueden ser suficientes para quien busca un acabado discreto.'
                ]
            },
            {
                titulo: 'Luz y color en pequeñas dosis',
                parrafos: [
                    'Un toque de colorete puede dar protagonismo a las mejillas, mientras que unas cejas peinadas aportan definición. Elegir un labial cercano al tono natural de los labios ayuda a mantener la coherencia del conjunto.'
                ]
            },
            {
                titulo: 'La libertad de elegir',
                parrafos: [
                    'No existe un número obligatorio de productos ni una única manera de conseguir un acabado natural. Algunas personas disfrutan de una rutina de cinco minutos; otras prefieren dedicar más tiempo a los detalles.',
                    'El mejor resultado es aquel que nos permite reconocernos en el espejo y sentirnos a gusto con nuestra propia imagen.'
                ]
            }
        ]
    },


    /* ============================================================================================
       CULTURA
       Articulos relacionados con cine, literatura y otras expresiones culturales
       ======================================================================================= */

    {
        id: 'cine-autor-sofa',
        seccion: 'cultura',
        titulo: 'Una noche de cine de autor en casa',
        imagen: '../images/cultura1.jpg',
        alt: 'Persona viendo una película en casa',
        resumen: 'Otra forma de disfrutar del séptimo arte: descubrir historias, observar los detalles y convertir una película en una experiencia.',
        autor: 'Redacción ÉTER',
        fecha: '2026-12-02',
        etiquetas: ['cine', 'tendencias'],
        secciones: [
            {
                titulo: 'Mirar más allá de la historia',
                parrafos: [
                    'El cine de autor invita a prestar atención a la manera en que se cuenta una historia. La composición de los planos, los silencios, la música y el color pueden transmitir tanto como los diálogos.',
                    'En lugar de elegir siempre por género, podemos explorar películas de un mismo director o descubrir producciones de otros países.'
                ]
            },
            {
                titulo: 'Preparar la sesión',
                parrafos: [
                    'Apagar las notificaciones, ajustar la iluminación y reservar tiempo para ver la película sin interrupciones ayuda a disfrutar de los detalles. Los subtítulos permiten acercarnos a las voces originales de los personajes.'
                ]
            },
            {
                titulo: 'Una conversación después de los créditos',
                parrafos: [
                    'Compartir impresiones con amigos o anotar una escena que nos haya sorprendido prolonga la experiencia. No hace falta comprender cada símbolo para disfrutar de una película: también hay espacio para las preguntas y las interpretaciones personales.'
                ]
            }
        ]
    },

    {
        id: 'librerias-independientes',
        seccion: 'cultura',
        titulo: 'Librerías independientes: lugares para descubrir historias',
        imagen: '../images/cultura2.jpg',
        alt: 'Librería independiente con libros enmoquetados', 
        resumen: 'Una invitación a recorrer pequeñas librerías, conversar con quienes las cuidan y encontrar lecturas inesperadas.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-28',
        etiquetas: ['libros', 'consejos'],
        secciones: [
            {
                titulo: 'El valor de una recomendación',
                parrafos: [
                    'Entrar en una librería sin un título decidido puede ser una experiencia creativa. Los libreros conocen sus estanterías y pueden orientar la búsqueda a partir de una emoción, un tema o una lectura que nos haya gustado.'
                ]
            },
            {
                titulo: 'Espacios para compartir cultura',
                parrafos: [
                    'Muchas librerías organizan presentaciones, conversaciones y clubes de lectura. Estas actividades permiten descubrir nuevas perspectivas y acercarse a libros que quizá no habríamos elegido por nuestra cuenta.',
                    'También son una oportunidad para conocer editoriales pequeñas y géneros poco habituales en nuestras estanterías.'
                ]
            },
            {
                titulo: 'Elegir sin prisa',
                parrafos: [
                    'Leer unas páginas, observar las ilustraciones y dejarse sorprender por una portada son formas de explorar. Una visita a la librería puede convertirse en un plan de fin de semana, incluso sin la intención de comprar un libro.'
                ]
            }
        ]
    },

    {
        id: 'del-libro-a-la-pantalla',
        seccion: 'cultura',
        titulo: 'Del libro a la pantalla: dos formas de contar una historia',
        imagen: '../images/cultura3.jpg',
        alt: 'Fotograma de una película basada en un libro',
        resumen: 'Literatura y cine se encuentran en las adaptaciones, donde una misma historia adquiere diferentes lenguajes y perspectivas.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-24',
        etiquetas: ['cine', 'libros'],
        secciones: [
            {
                titulo: 'La imaginación del lector',
                parrafos: [
                    'Cuando leemos una novela, construimos mentalmente los escenarios y las voces de los personajes. Cada lector puede imaginar de manera distinta una misma habitación, una conversación o un paisaje descrito por el autor.'
                ]
            },
            {
                titulo: 'El lenguaje de las imágenes',
                parrafos: [
                    'Una adaptación cinematográfica transforma esas palabras en imágenes, sonidos e interpretaciones. Para condensar una historia en una película, algunas escenas cambian de orden y ciertos personajes pueden adquirir una importancia diferente.',
                    'Estas decisiones no tienen por qué convertir la adaptación en una copia imperfecta: también pueden ofrecer una nueva lectura de la obra.'
                ]
            },
            {
                titulo: 'Una experiencia doble',
                parrafos: [
                    'Leer un libro y después ver su adaptación permite comparar cómo funcionan ambos lenguajes. Podemos observar qué emociones transmite cada versión y qué detalles aparecen únicamente en una de ellas.'
                ]
            }
        ]
    },


    /* =======================================================================================
       ESTILO DE VIDA
       Articulos sobre bienestar, gastronomía y actividades de la vida cotidiana
       ========================================================================================== */

    {
        id: 'lectura-lenta',
        seccion: 'estiloVida',
        titulo: 'Slow living: recuperar el placer de leer sin prisa',
        imagen: '../images/esv1.jpg',
        alt: 'Persona leyendo un libro en un parque',
        resumen: 'Pequeños rituales para reservar un espacio a la lectura y disfrutar de los momentos cotidianos sin convertirlos en otra obligación.',
        autor: 'Redacción ÉTER',
        fecha: '2026-12-03',
        etiquetas: ['bienestar', 'libros', 'consejos'],
        secciones: [
            {
                titulo: 'Encontrar un momento propio',
                parrafos: [
                    'Leer unas páginas al despertar o antes de dormir puede ser una manera agradable de separar distintas partes del día. No es necesario establecer una meta de libros ni controlar cuánto avanzamos en cada sesión.'
                ]
            },
            {
                titulo: 'Crear un rincón de lectura',
                parrafos: [
                    'Una silla cómoda, una luz adecuada y un lugar donde dejar el libro son suficientes para preparar un pequeño espacio. Tener la lectura a mano facilita retomarla cuando aparece un momento libre.',
                    'Dejar el teléfono en silencio puede ayudar si las notificaciones nos distraen, aunque cada persona puede encontrar su propia manera de concentrarse.'
                ]
            },
            {
                titulo: 'Disfrutar sin medir el tiempo',
                parrafos: [
                    'Releer un párrafo, cerrar el libro para reflexionar o abandonar una historia que no nos interesa también forma parte de la experiencia. Leer despacio no es una competición, sino una forma de disfrutar de la atención.'
                ]
            }
        ]
    },

    {
        id: 'cocina-temporada',
        seccion: 'estiloVida',
        titulo: 'Sabores de invierno: el arte de cocinar con la temporada',
        imagen: '../images/esv2.jpg',
        alt: 'Mesa con platos de invierno y productos de temporada',
        resumen: 'Cítricos, verduras y legumbres inspiran una cocina casera, sencilla y llena de contrastes.',
        autor: 'Redacción ÉTER',
        fecha: '2026-12-01',
        etiquetas: ['gastronomía', 'sostenibilidad', 'consejos'],
        secciones: [
            {
                titulo: 'Inspirarse en el mercado',
                parrafos: [
                    'Los puestos de frutas y verduras son una buena fuente de ideas para renovar el menú. En invierno, productos como los puerros, las coles, las naranjas y las mandarinas permiten combinar sabores frescos con platos reconfortantes.'
                ]
            },
            {
                titulo: 'Una mesa llena de contrastes',
                parrafos: [
                    'Una crema de calabaza con semillas tostadas puede acompañar una ensalada de naranja y aceitunas. Las legumbres admiten distintas combinaciones con verduras, hierbas aromáticas y especias, sin necesidad de una preparación complicada.',
                    'Cuidar la presentación, incluso en una comida cotidiana, invita a descubrir los colores y las texturas de los ingredientes.'
                ]
            },
            {
                titulo: 'Aprovechar lo que tenemos',
                parrafos: [
                    'Planificar las comidas a partir de los alimentos que ya están en casa puede evitar compras innecesarias. Guardar y conservar correctamente las sobras permite utilizarlas en nuevas preparaciones y reducir el desperdicio.'
                ]
            }
        ]
    },

    {
        id: 'domingo-desconexion',
        seccion: 'estiloVida',
        titulo: 'El arte de un domingo sin prisas',
        imagen: '../images/esv3.jpg',
        alt: 'Persona disfrutando de un domingo en casa',
        resumen: 'Desayunos tranquilos, pequeños paseos y tiempo para disfrutar de los planes más sencillos.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-27',
        etiquetas: ['bienestar', 'gastronomía', 'consejos'],
        secciones: [
            {
                titulo: 'Una mañana diferente',
                parrafos: [
                    'Un domingo puede comenzar con un desayuno preparado sin mirar constantemente el reloj. Un café, una tostada y un poco de música bastan para cambiar el ritmo de una mañana habitual.'
                ]
            },
            {
                titulo: 'Salir a descubrir lo cercano',
                parrafos: [
                    'Pasear por un barrio conocido permite redescubrir detalles que pasan desapercibidos durante la semana. Una fachada, una pequeña tienda o un banco al sol pueden convertirse en parte de un plan improvisado.',
                    'No hace falta organizar una excursión compleja: elegir un recorrido corto y cómodo también puede resultar agradable.'
                ]
            },
            {
                titulo: 'Dejar espacio a la espontaneidad',
                parrafos: [
                    'Reservar un rato para escuchar música, cocinar o conversar con alguien querido no requiere una agenda perfecta. Un día de descanso no tiene que ser productivo ni parecerse al de otras personas. Lo importante es encontrar actividades que realmente nos apetezcan.'
                ]
            }
        ]
    }

];
