/*
 * ÉTER - Datos de los artículos
 * Cada artículo tiene: id, sección, título, resumen, autor, fecha,
 * etiquetas y secciones de contenido (subtítulo + párrafos).
 * El resto de la web (listados, buscador, guardados, índice, tiempo de
 * lectura...) se genera a partir de este array desde Principal.js.
 */
const ARTICULOS = [
    {
        id: 'maquillaje-monocromo',
        seccion: 'belleza',
        titulo: 'Un solo color para todo el rostro: el maquillaje monocromo',
        resumen: 'Labios, mejillas y párpados en la misma gama: la tendencia que simplifica el neceser y da un acabado fresco.',
        autor: 'Redacción ÉTER',
        fecha: '2026-11-27',
        etiquetas: ['maquillaje', 'tendencias'],
        secciones: [
            {
                titulo: 'Menos productos, más armonía',
                parrafos: [
                    'El maquillaje monocromo propone elegir un único tono y repetirlo en varias zonas del rostro. Como apuntábamos en nuestra entrevista de portada con el maquillador Roberto Siguero, se trata de una tendencia que se ha consolidado en los últimos años por su resultado fresco y dinámico.',
                    'La clave está en la coherencia: un mismo pigmento aplicado en labios, mejillas y párpados crea una sensación de unidad que favorece a casi cualquier tono de piel.'
                ]
            },
            {
                titulo: 'Cómo elegir el color',
                parrafos: [
                    'Los tonos melocotón, rosa y terracota son los más fáciles de llevar. Conviene probar el producto sobre la mejilla y a la luz natural antes de decidirse, ya que el mismo color puede verse muy distinto bajo una luz artificial.',
                    'Para pieles muy claras funcionan mejor las versiones suaves y translúcidas. En pieles más oscuras, los tonos ciruela, cobre y coral aportan profundidad sin endurecer las facciones.'
                ]
            },
            {
                titulo: 'Productos que lo hacen posible',
                parrafos: [
                    'Los productos multiuso en crema o en barra son los grandes aliados de esta técnica: se extienden con los dedos, se difuminan en segundos y evitan cargar la piel con demasiadas capas.',
                    'Para que dure todo el día, basta con sellar el color con un poco de polvo translúcido en las zonas donde más se mueve el maquillaje, como los párpados y el contorno de los labios.'
                ]
            }
        ]
    },
    {
        id: 'piel-invierno',
        seccion: 'belleza',
        titulo: 'Piel en invierno: una rutina sencilla que sí funciona',
        resumen: 'El frío y la calefacción resecan la piel. Tres pasos básicos para mantenerla cómoda y luminosa hasta primavera.',
        autor: 'Lucía Marín',
        fecha: '2026-11-25',
        etiquetas: ['piel', 'consejos'],
        secciones: [
            {
                titulo: 'Limpiar sin agredir',
                parrafos: [
                    'En invierno la barrera cutánea sufre más. Los limpiadores muy espumosos arrastran los lípidos naturales de la piel, por lo que conviene cambiarlos por texturas en leche, bálsamo o gel suave.',
                    'El agua muy caliente también reseca. Lavar el rostro con agua tibia y secarlo a toquecitos, sin frotar, ya marca una diferencia visible en pocos días.'
                ]
            },
            {
                titulo: 'Hidratar y nutrir',
                parrafos: [
                    'Hidratar y nutrir no es lo mismo. Los sérums con ácido hialurónico aportan agua, pero necesitan una crema que la selle. Ceramidas, escualano y manteca de karité ayudan a reforzar esa barrera.',
                    'Los labios y el contorno de ojos merecen productos propios, porque su piel es más fina y pierde humedad con mayor rapidez.'
                ]
            },
            {
                titulo: 'No olvidar el protector solar',
                parrafos: [
                    'Aunque el sol parezca débil, la radiación ultravioleta sigue presente. Un protector de amplio espectro por las mañanas es el gesto que más envejecimiento previene durante todo el año.',
                    'Si la piel se vuelve muy sensible, es mejor simplificar la rutina y consultar con un dermatólogo antes de añadir nuevos activos.'
                ]
            }
        ]
    },
    {
        id: 'sastreria-oversize',
        seccion: 'moda',
        titulo: 'La sastrería se relaja: vuelve la americana oversize',
        resumen: 'Hombros marcados, corte generoso y mucha versatilidad: la prenda que ya domina los armarios de esta temporada.',
        autor: 'Daniel Ortega',
        fecha: '2026-11-28',
        etiquetas: ['tendencias', 'consejos'],
        secciones: [
            {
                titulo: 'Del armario de ellos al de todos',
                parrafos: [
                    'La americana de corte amplio ha dejado de ser una prenda formal para convertirse en un básico de uso diario. Su silueta cómoda y estructurada transmite seguridad sin renunciar a la comodidad.',
                    'Las pasarelas de esta temporada la han reinterpretado en lanas ligeras, tweeds suaves y tejidos reciclados, con hombreras discretas y largos que superan la cadera.'
                ]
            },
            {
                titulo: 'Cómo combinarla',
                parrafos: [
                    'El truco está en equilibrar volúmenes. Si la americana es amplia, conviene llevar debajo prendas ajustadas o rectas, como una camiseta blanca, un jersey fino de cuello alto o unos vaqueros de pierna recta.',
                    'Para un look de oficina, basta con sumar un pantalón de pinzas y mocasines. Para uno más informal, zapatillas blancas y una camiseta básica resuelven el conjunto en un minuto.'
                ]
            },
            {
                titulo: 'Dónde merece la pena invertir',
                parrafos: [
                    'Al tratarse de una prenda que se usa durante años, vale la pena fijarse en el tejido y las costuras. La lana fría y las mezclas con algo de elastano mantienen mejor la forma.',
                    'Probar la americana con el brazo levantado es una buena prueba: si la manga sube demasiado o tira de los hombros, no es la talla adecuada.'
                ]
            }
        ]
    },
    {
        id: 'moda-circular',
        seccion: 'moda',
        titulo: 'Moda circular: segunda mano sin renunciar al estilo',
        resumen: 'Comprar prendas de segunda mano es cada vez más fácil. Guía práctica para encontrar piezas únicas y cuidar el planeta.',
        autor: 'Marta Esteban',
        fecha: '2026-11-22',
        etiquetas: ['sostenibilidad', 'consejos'],
        secciones: [
            {
                titulo: 'Por qué la segunda mano ya no es una alternativa',
                parrafos: [
                    'La industria textil es una de las que más recursos consume. Dar una segunda vida a la ropa reduce residuos y emisiones, y además permite acceder a piezas de calidad a precios más ajustados.',
                    'Mercadillos, tiendas vintage y plataformas digitales ofrecen hoy un catálogo amplísimo, con prendas de firma y diseños que ya no se fabrican.'
                ]
            },
            {
                titulo: 'Cómo comprar con criterio',
                parrafos: [
                    'Antes de comprar, conviene revisar etiquetas, forros y costuras. Los tejidos naturales como la lana, el lino y el algodón suelen envejecer mejor que los sintéticos de baja calidad.',
                    'Una regla útil: si no se puede combinar con al menos tres prendas que ya se tienen, probablemente no sea una buena compra.'
                ]
            },
            {
                titulo: 'Cuidar para que dure',
                parrafos: [
                    'Lavar a baja temperatura, evitar la secadora y arreglar los pequeños desperfectos a tiempo alarga la vida de cualquier prenda. Un buen arreglo en una sastrería cuesta mucho menos que reemplazar la pieza.'
                ]
            }
        ]
    },
    {
        id: 'cine-autor-sofa',
        seccion: 'cultura',
        titulo: 'Cine de autor: cómo descubrirlo sin salir del sofá',
        resumen: 'Plataformas, filmotecas y ciclos en línea: un mapa para ampliar horizontes cinematográficos sin gastar de más.',
        autor: 'Javier Solís',
        fecha: '2026-11-26',
        etiquetas: ['cine', 'tendencias'],
        secciones: [
            {
                titulo: 'Más allá de las novedades',
                parrafos: [
                    'El catálogo del cine de autor nunca había estado tan al alcance. Además de las grandes plataformas, muchas filmotecas ofrecen ciclos temáticos en línea, a menudo gratuitos o a precios simbólicos.',
                    'Seguir un ciclo dedicado a un director o a una cinematografía concreta es una de las formas más agradables de aprender: cada película ilumina a la siguiente.'
                ]
            },
            {
                titulo: 'Cómo elegir qué ver',
                parrafos: [
                    'Los festivales son un buen punto de partida. Las películas premiadas en Cannes, Berlín o San Sebastián suelen llegar a las plataformas pocos meses después de su estreno.',
                    'También ayuda leer críticas de más de una fuente y fijarse en las recomendaciones de programadores y programadoras, que suelen explicar por qué una película merece ser vista.'
                ]
            },
            {
                titulo: 'Crear el ambiente adecuado',
                parrafos: [
                    'Apagar el móvil, bajar las luces y ver la película del tirón cambia por completo la experiencia. Si se hacen pausas, mejor que sean planificadas y no por notificaciones.'
                ]
            }
        ]
    },
    {
        id: 'librerias-independientes',
        seccion: 'cultura',
        titulo: 'Librerías independientes: pequeños refugios con mucho futuro',
        resumen: 'Frente a las grandes cadenas, las librerías de barrio apuestan por la curaduría, los clubes de lectura y el trato cercano.',
        autor: 'Elena Cuesta',
        fecha: '2026-11-20',
        etiquetas: ['libros', 'tendencias'],
        secciones: [
            {
                titulo: 'Un modelo que resiste',
                parrafos: [
                    'Mientras las ventas en línea crecen, las librerías independientes han encontrado su lugar en la especialización. Muchas se centran en un género, una lengua o una temática concreta, y eso les da una identidad difícil de imitar.',
                    'El consejo de quien las atiende suele ser más valioso que cualquier algoritmo: conocen al lector y saben qué libro puede sorprenderle.'
                ]
            },
            {
                titulo: 'Más que un lugar de compra',
                parrafos: [
                    'Presentaciones, clubes de lectura y talleres de escritura convierten estos espacios en puntos de encuentro. Para muchos barrios, la librería es también un pequeño centro cultural.',
                    'Algunas ofrecen suscripciones mensuales con una selección sorpresa, una fórmula que fideliza y descubre autores nuevos.'
                ]
            },
            {
                titulo: 'Cómo apoyarlas',
                parrafos: [
                    'Comprar allí los regalos de fin de año, pedir los títulos por encargo y asistir a sus actividades son formas sencillas de ayudar a que sigan abiertas.'
                ]
            }
        ]
    },
    {
        id: 'lectura-lenta',
        seccion: 'estiloVida',
        titulo: 'Lectura lenta: diez minutos al día para desconectar',
        resumen: 'Leer sin prisa, sin pantallas y sin objetivos: un hábito pequeño con efectos notables sobre la atención y el descanso.',
        autor: 'Clara Beltrán',
        fecha: '2026-11-29',
        etiquetas: ['bienestar', 'libros', 'consejos'],
        secciones: [
            {
                titulo: 'Qué es la lectura lenta',
                parrafos: [
                    'La lectura lenta consiste en leer con atención plena, sin saltar líneas, sin consultar el móvil y sin marcarse una meta de páginas. Es una forma de recuperar un ritmo que la vida digital nos ha ido quitando.',
                    'No hace falta elegir libros difíciles: lo importante es la actitud con la que se lee, no el título.'
                ]
            },
            {
                titulo: 'Cómo empezar',
                parrafos: [
                    'Bastan diez minutos al día. Conviene elegir siempre el mismo momento, por ejemplo antes de dormir o después del café de la mañana, y un lugar cómodo con buena luz.',
                    'Si el texto se lee en pantalla, ayuda activar un tema cálido de lectura y aumentar el tamaño de la letra para reducir la fatiga visual.'
                ]
            },
            {
                titulo: 'Qué beneficios aporta',
                parrafos: [
                    'Quienes mantienen el hábito describen mayor capacidad de concentración, menos ansiedad y un sueño más reparador. No son milagros: simplemente dedicamos un rato a una sola tarea.'
                ]
            }
        ]
    },
    {
        id: 'cocina-temporada',
        seccion: 'estiloVida',
        titulo: 'Cocina de temporada: lo que toca comer en invierno',
        resumen: 'Verduras de raíz, cítricos y legumbres: el producto de estación es más sabroso, más barato y más sostenible.',
        autor: 'Pablo Vidal',
        fecha: '2026-11-18',
        etiquetas: ['gastronomía', 'sostenibilidad', 'consejos'],
        secciones: [
            {
                titulo: 'El mercado en invierno',
                parrafos: [
                    'Cuando baja la temperatura llegan al mercado las coles, los puerros, las alcachofas, las naranjas y las mandarinas. Comer lo que toca asegura mejor sabor y un precio más justo, porque el producto no viaja miles de kilómetros.',
                    'Las legumbres, además, son un clásico del invierno: nutritivas, económicas y muy versátiles.'
                ]
            },
            {
                titulo: 'Tres ideas fáciles',
                parrafos: [
                    'Una crema de calabaza con un chorrito de aceite de oliva y semillas tostadas es reconfortante y rápida de preparar. Unas alcachofas confitadas se conservan varios días en la nevera.',
                    'Los cítricos no son solo para el postre: una ensalada de naranja, cebolla roja y aceitunas aporta frescura a los platos más contundentes.'
                ]
            },
            {
                titulo: 'Planificar para no desperdiciar',
                parrafos: [
                    'Hacer una lista semanal, congelar las sobras y aprovechar los caldos de verduras reduce el desperdicio y ahorra tiempo entre semana.'
                ]
            }
        ]
    }
];
