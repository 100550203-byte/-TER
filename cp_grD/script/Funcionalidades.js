/*
 * ÉTER - Funcionalidad principal
 * Requiere script/articulos.js (array ARTICULOS) cargado antes.
 *
 * Funcionalidades:
 *  1. Tres temas de color (claro, oscuro, sepia)
 *  2. Selector de tamaño de letra (pequeño, mediano, grande)
 *  3. Barra de progreso de lectura
 *  4. Calculador de tiempo de lectura (200 palabras/minuto)
 *  5. Guardar artículos + sección "Guardados"
 *  6. Filtrado por etiquetas
 *  7. Índice (tabla de contenidos) automático e interactivo
 *  8. Buscador con resaltado de coincidencias
 *  9. Selector de idioma ES / EN / IT (interfaz)
 * Las preferencias se guardan en localStorage.
 */
(function () {
    'use strict';

    /* ============================================================
     * Utilidades
     * ============================================================ */
    // Funciones de ayuda para seleccionar elementos del DOM
    const $ = (sel, raiz) => (raiz || document).querySelector(sel);
    const $$ = (sel, raiz) => Array.from((raiz || document).querySelectorAll(sel));

    // Crea un elemento DOM de forma segura (sin innerHTML)
    function crear(etiqueta, atributos, ...hijos) {
        const e = document.createElement(etiqueta);
        // Recorre los atributos y los asigna al elemento
        if (atributos) {
            Object.keys(atributos).forEach(function (k) {
                const v = atributos[k];
                if (v === false || v === null || v === undefined) { return; }
                if (k === 'class') { e.className = v; }
                // Añade los eventos cuyo nombre comienza por "on"
                else if (k.indexOf('on') === 0) { e.addEventListener(k.slice(2), v); }
                // Asigna el resto de los atributos
                else { e.setAttribute(k, v === true ? '' : v); }
            });
        }
        hijos.flat().forEach(function (h) {
            if (h === null || h === undefined || h === false) { return; }
            e.append(h.nodeType ? h : document.createTextNode(String(h)));
        });
        return e;
    }

    // Quita tildes y pasa a minúsculas (búsqueda insensible a acentos)
    function normalizar(texto) {
        return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function leer(clave, defecto) {
        try {
            const v = window.localStorage.getItem(clave);
            return v === null ? defecto : v;
        } catch (e) { return defecto; }
    }
    function escribir(clave, valor) {
        try { window.localStorage.setItem(clave, valor); } catch (e) { /* sin almacenamiento */ }
    }

    /* ============================================================
     * Estado y textos (ES / EN)
     * ============================================================ */
    const CLAVES = {
        tema: 'eter_tema',
        tam: 'eter_tam',
        idioma: 'eter_idioma',
        guardados: 'eter_guardados'
    };
    const estado = {
        tema: leer(CLAVES.tema, 'claro'),
        tam: leer(CLAVES.tam, 'mediano'),
        idioma: leer(CLAVES.idioma, 'es')
    };
    if (['claro', 'oscuro', 'sepia'].indexOf(estado.tema) < 0) { estado.tema = 'claro'; }
    if (['pequeno', 'mediano', 'grande'].indexOf(estado.tam) < 0) { estado.tam = 'mediano'; }
    if (['es', 'en','it'].indexOf(estado.idioma) < 0) { estado.idioma = 'es'; }
    
    /* Textos para diferentes idiomas */
    const TEXTOS = {
        es: {
            ajustes: 'Ajustes de lectura',
            accesibilidad: 'ACCESIBILIDAD',
            tema: 'Tema de color',
            claro: 'Claro',
            oscuro: 'Oscuro',
            sepia: 'Sepia',
            tamano: 'Tamaño del texto',
            pequeno: 'Pequeño',
            mediano: 'Mediano',
            grande: 'Grande',
            idioma: 'Idioma',
            buscar: 'Buscar',
            buscarEtiqueta: 'Buscar artículos',
            buscarAyuda: 'Título, texto o etiqueta',
            etiquetas: 'Filtrar por etiqueta',
            todas: 'Todas',
            resultados: '{n} artículos encontrados',
            resultado1: '1 artículo encontrado',
            indice: 'Índice',
            indiceArticulo: 'En este artículo',
            indiceNav: 'Índice de artículos',
            guardar: 'Guardar',
            guardado: 'Guardado',
            guardarAria: 'Guardar artículo: {t}',
            quitarAria: 'Quitar de guardados: {t}',
            avisoGuardado: 'Artículo guardado',
            avisoQuitado: 'Artículo eliminado de guardados',
            minLectura: '{n} min de lectura',
            palabras: '{n} palabras',
            por: 'Por',
            leerMas: 'Leer artículo',
            progreso: 'Progreso de lectura',
            sinResultados: 'No hay artículos que coincidan con tu búsqueda.',
            sinGuardados: 'Todavía no has guardado ningún artículo.',
            explorar: 'Explorar artículos',
            noEncontrado: 'No hemos encontrado este artículo.',
            volver: 'Volver a la portada',
            limpiar: 'Quitar filtros',
            cargando: 'Cargando…',
            herramientas: 'Herramientas de lectura',
            compartir: 'Compartir',
            compartirAria: 'Compartir artículo',
            enlaceCopiado: 'Enlace copiado correctamente',
            errorCompartir: 'No se ha podido compartir el artículo'
        },
        en: {
            ajustes: 'Reading settings',
            accesibilidad: 'ACCESSIBILITY',
            tema: 'Colour theme',
            claro: 'Light',
            oscuro: 'Dark',
            sepia: 'Sepia',
            tamano: 'Text size',
            pequeno: 'Small',
            mediano: 'Medium',
            grande: 'Large',
            idioma: 'Language',
            buscar: 'Search',
            buscarEtiqueta: 'Search articles',
            buscarAyuda: 'Title, text or tag',
            etiquetas: 'Filter by tag',
            todas: 'All',
            resultados: '{n} articles found',
            resultado1: '1 article found',
            indice: 'Contents',
            indiceArticulo: 'In this article',
            indiceNav: 'Article index',
            guardar: 'Save',
            guardado: 'Saved',
            guardarAria: 'Save article: {t}',
            quitarAria: 'Remove from saved: {t}',
            avisoGuardado: 'Article saved',
            avisoQuitado: 'Article removed from saved',
            minLectura: '{n} min read',
            palabras: '{n} words',
            por: 'By',
            leerMas: 'Read article',
            progreso: 'Reading progress',
            sinResultados: 'No articles match your search.',
            sinGuardados: 'You have not saved any articles yet.',
            explorar: 'Browse articles',
            noEncontrado: 'We could not find this article.',
            volver: 'Back to the homepage',
            limpiar: 'Clear filters',
            cargando: 'Loading…',
            herramientas: 'Reading tools',
            compartir: 'Share',
            compartirAria: 'Share article',
            enlaceCopiado: 'Link copied successfully',
            errorCompartir: 'The article could not be shared'
        }
    };
    TEXTOS.it = TEXTOS_IT;
    function t(clave, vars) {
        let s = (TEXTOS[estado.idioma] && TEXTOS[estado.idioma][clave]) || TEXTOS.es[clave] || clave;
        Object.keys(vars || {}).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
        return s;
    }

    // Nombres de sección y etiquetas
    const SECCIONES = {
        moda: {
        es: 'Moda',
        en: 'Fashion',
        it: 'Moda'
    },
    belleza: {
        es: 'Belleza',
        en: 'Beauty',
        it: 'Bellezza'
    },
    cultura: {
        es: 'Cultura',
        en: 'Culture',
        it: 'Cultura'
    },
    estiloVida: {
        es: 'Estilo de vida',
        en: 'Lifestyle',
        it: 'Stile di vita'
    }
    };
    const ETIQUETAS_EN = {
        tendencias: 'trends', sostenibilidad: 'sustainability', consejos: 'tips',
        maquillaje: 'makeup', piel: 'skin', cine: 'film', libros: 'books',
        bienestar: 'wellbeing', 'gastronomía': 'food'
    };
    const nombreSeccion = (id) => SECCIONES[id][estado.idioma];
    const nombreEtiqueta = (e) => {
    if (estado.idioma === 'en') {
        return ETIQUETAS_EN[e] || e;
    }

    if (estado.idioma === 'it') {
        return ETIQUETAS_IT[e] || e;
    }

    return e;
    };
    // El contenido de los artículos está en español
    const langContenido = (a) =>
        a?.idiomaContenido || estado.idioma;
    // Traducción de los textos estáticos ya existentes en el HTML
    const ESTATICO_EN = {
        'Moda': 'Fashion', 'Belleza': 'Beauty', 'Cultura': 'Culture',
        'Estilo de vida': 'Lifestyle', 'Guardados': 'Saved',
        'Suscribete': 'Subscribe', 'Suscríbete': 'Subscribe', 'Secciones': 'Sections',
        'Quiénes somos': 'About us', 'Contacto': 'Contact', 'Ayuda': 'Help',
        'Preguntas frecuentes': 'FAQ', 'Política de privacidad': 'Privacy policy',
        'Aviso legal': 'Legal notice', 'Más allá de lo visible.': 'Beyond the visible.',
        'Novedades': 'What\u2019s new', 'Leer más': 'Read more',
        'Pagina Principal': 'Home', 'Buscador': 'Search', 'Cuenta': 'Account',
        'Suscripción': 'Subscription', 'Artículo': 'Article',
        'BELLEZA': 'BEAUTY', 'MODA': 'FASHION', 'CULTURA': 'CULTURE',
        'ESTILO DE VIDA': 'LIFESTYLE', 'BUSCADOR': 'SEARCH', 'CUENTA': 'ACCOUNT',
        'SUSCRIPCIÓN': 'SUBSCRIPTION', 'GUARDADOS': 'SAVED'
    };
  function traducirEstatico() {

    const diccionarios = {
        es: {},
        en: {
            ...ESTATICO_EN,
            ...ESTATICO_EN_EXTRA,
            ...QUIENES_SOMOS_EN,
            ...CONTACTO_EN,
            ...SUSCRIPCION_EN,
            ...FAQ_EN,
            ...PRIVACIDAD_EN,
            ...AVISO_LEGAL_EN,
            ...CUENTA_EN
        },
        it:{
            ...ESTATICO_IT,
            ...QUIENES_SOMOS_IT,
            ...CONTACTO_IT,
            ...SUSCRIPCION_IT,
            ...FAQ_IT,
            ...PRIVACIDAD_IT,
            ...AVISO_LEGAL_IT,
            ...CUENTA_IT
        } 
    };

    const diccionario = diccionarios[estado.idioma];

    const sel = `
        header *,
        .menu-navegacion *,
        .navegacion *,
        footer *,
        .ruta *,
        .pagina h1,
        .novedades > h1,
        .destacado-texto *,
        .saltar,
        .articulo-pie a,
        .qs-lema,
        .qs-intro *,
        .qs-bloques *,
        .qs-suscripcion *,
        .lista-contacto *,
        .sus-intro *,
        .sus-formulario *,
        .sus-mensaje,
        .cuenta-texto,
        .cuenta-bloque h2,
        .cuenta-bloque label,
        .cuenta-bloque button,
        .cuenta-avisos,
        .cuenta-error,
        .cuenta-mensaje,

        /*Páginas de ayuda*/
        .ayuda-intro *,
        .ayuda-contenido *,
        .ayuda-final *,
        .documento-legal *
    `;
    //Traducir el título de la pestaña
    if (!document.documentElement.dataset.tituloEs){
        document.documentElement.dataset.tituloEs = document.title;
    }
    document.title = diccionario[document.documentElement.dataset.tituloEs] || document.documentElement.dataset.tituloEs;

    $$(sel).forEach(function (el) {

        if (el.children.length > 0) return;

        if (el.dataset.es === undefined) {
            el.dataset.es = el.textContent;
        }

        const original = el.dataset.es.trim();
        el.textContent =
            diccionario[original] || el.dataset.es;
    });

    // Traducir las descripciones accesibles
    $$('header [alt], footer [alt], #menu-lateral [alt], header [aria-label], #menu-lateral[aria-label], #menu-lateral [aria-label], .destacado-imagen .cuenta-pagina [placeholder], .sus-formulario [placeholder]')
        .forEach(function (el) {

        ['alt', 'aria-label', 'placeholder'].forEach(function (atributo) {

            if (!el.hasAttribute(atributo)) return;

            const clave = 'data-original-' + atributo;
        // Guarda el texto original en español la primera vez
            if (!el.hasAttribute(clave)) {
                el.setAttribute(
                    clave,
                    el.getAttribute(atributo)
                );
            }

            const original = el.getAttribute(clave);

            el.setAttribute(
                atributo,
                diccionario[original] || original
            );
        });
    });
}

    /* ============================================================
     * Aviso accesible (aria-live)
     * ============================================================ */
    let temporizadorAviso = null;
    function anunciar(mensaje) {
        let aviso = $('#aviso');
        if (!aviso) {
            aviso = crear('div', { id: 'aviso', class: 'aviso', role: 'status', 'aria-live': 'polite' });
            document.body.append(aviso);
        }
        aviso.textContent = mensaje;
        window.clearTimeout(temporizadorAviso);
        temporizadorAviso = window.setTimeout(function () { aviso.textContent = ''; }, 3000);
    }

    /* ============================================================
     * 1 y 2. Tema de color y tamaño de letra
     * ============================================================ */
    /*Cambiar el tema de color */
    function aplicarTema() {
        document.body.classList.remove('oscuro', 'sepia');
        if (estado.tema !== 'claro') { document.body.classList.add(estado.tema); }
    }
    /*Cambiar el tamaño de letra */
    function aplicarTam() {
    const html = document.documentElement;
    // Eliminar las clases anteriores
    html.classList.remove(
        'tam-pequeno',
        'tam-mediano',
        'tam-grande'
    );
    // Eliminar las clases antiguas del body
    document.body.classList.remove(
        'tam-pequeno',
        'tam-mediano',
        'tam-grande'
    );
    // Aplicar el tamaño seleccionado
    html.classList.add('tam-' + estado.tam);
}
    /*Actualizar los controles de tema, tamaño y idioma según el estado actual */
    function actualizarControles() {
        $$('[data-tema]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.dataset.tema === estado.tema));
        });
        $$('[data-tam]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.dataset.tam === estado.tam));
        });
        $$('select[data-idioma]').forEach(function (s) { s.value = estado.idioma; });
        $$('[data-t]').forEach(function (e) { e.textContent = t(e.dataset.t); });
    }
    /*generar un grupo de botones para el menú de accesibilidad */
    function grupoBotones(clave, tituloClave, opciones, atributo) {
        const botones = crear('div', { class: 'botones' });
        opciones.forEach(function (op) {
            const attrs = {
                type: 'button',
                class: 'btn-opcion',
                'aria-pressed': 'false',
                onclick: function () {
                    estado[clave] = op;
                    escribir(CLAVES[clave], op);
                    aplicarTema();
                    aplicarTam();
                    actualizarControles();
                    renderizarTodo();
                }
            };
            attrs['data-' + atributo] = op;
            botones.append(crear('button', attrs, crear('span', { 'data-t': op }, t(op))));
        });
        return crear('fieldset', { class: 'grupo-ajuste' },
            crear('legend', { 'data-t': tituloClave }, t(tituloClave)), botones);
    }
/*generar un grupo de selección de idioma para el menú de accesibilidad */
    function grupoIdioma() {
        const select = crear('select', {
            id: 'selector-idioma' + Math.floor(Math.random() * 1e6),
            'data-idioma': 'true',
            onchange: function (e) {
                estado.idioma = e.target.value;
                escribir(CLAVES.idioma, estado.idioma);
                document.documentElement.lang = estado.idioma;
                actualizarControles();
                traducirEstatico();
                renderizarTodo();
            }
        },
            crear('option', { value: 'es' }, 'ES \u2013 Español'),
            crear('option', { value: 'en' }, 'EN \u2013 English'),
            crear('option', { value: 'it' }, 'IT \u2013 Italiano')
        );
        return crear('div', { class: 'grupo-ajuste' },
            crear('label', { for: select.id, 'data-t': 'idioma', style: 'display:block;font-weight:bold;margin-bottom:8px' }, t('idioma')),
            select);
    }

    function montarControles(contenedor, conIdioma) {
        contenedor.append(
            grupoBotones('tema', 'tema', ['claro', 'oscuro', 'sepia'], 'tema'),
            grupoBotones('tam', 'tamano', ['pequeno', 'mediano', 'grande'], 'tam')
        );
        if (conIdioma) { contenedor.append(grupoIdioma()); }
    }

    // Controles dentro del menú lateral original
    function montarPanelAjustes() {
        const controles = $('#controles-menu');
        if (!controles) return;
        controles.append(grupoIdioma());
        controles.append(grupoBotones('tam', 'tamano', ['pequeno', 'mediano', 'grande'], 'tam'));
        controles.append(grupoBotones('tema', 'tema', ['claro', 'oscuro', 'sepia'], 'tema'));
    }

    /* ============================================================
     * 3. Barra de progreso de lectura
     * ============================================================ */
    function montarProgreso() {
        const cont = $('.progreso');
        const barra = $('.progreso-barra');
        if (!cont || !barra) { return; }
        let pendiente = false;

        function calcular() {
            pendiente = false;
            const y = window.scrollY || document.documentElement.scrollTop;
            const articulo = $('#articulo');
            let inicio = 0;
            let fin = document.documentElement.scrollHeight - window.innerHeight;
            if (articulo) {
                const r = articulo.getBoundingClientRect();
                inicio = 0;
                fin = y + r.bottom - window.innerHeight;
            }
            let p = fin > inicio ? (y - inicio) / (fin - inicio) : 1;
            p = Math.max(0, Math.min(1, p));
            barra.style.transform = 'scaleX(' + p + ')';
            cont.setAttribute('aria-valuenow', String(Math.round(p * 100)));
        }
        function pedir() {
            if (!pendiente) { pendiente = true; window.requestAnimationFrame(calcular); }
        }
        window.addEventListener('scroll', pedir, { passive: true });
        window.addEventListener('resize', pedir);
        calcular();
        document.addEventListener('contenido-renderizado', pedir);
    }

    /* ============================================================
     * 4. Tiempo de lectura (200 palabras por minuto)
     * ============================================================ */
    const PALABRAS_POR_MINUTO = 200;
    function contarPalabras(texto) {
        const p = texto.trim().split(/\s+/).filter(Boolean);
        return p.length;
    }
    function minutosLectura(palabras) {
        return Math.max(1, Math.ceil(palabras / PALABRAS_POR_MINUTO));
    }
    function textoArticulo(a) {
        return [a.titulo, a.resumen].concat(a.secciones.map(function (s) {
            return s.titulo + ' ' + s.parrafos.join(' ');
        })).join(' ');
    }
    function textoCuerpo(a) {
        return a.secciones.map(function (s) { return s.titulo + ' ' + s.parrafos.join(' '); }).join(' ');
    }
    function textoMeta(palabras) {
        return t('minLectura', { n: minutosLectura(palabras) }) + ' \u00b7 ' + t('palabras', { n: palabras });
    }

    /* ============================================================
     * 5. Guardar artículos
     * ============================================================ */
    function leerGuardados() {
        try {
            const ids = JSON.parse(leer(CLAVES.guardados, '[]'));
            return Array.isArray(ids) ? ids.filter(function (id) {
                return ARTICULOS.some(function (a) { return a.id === id; });
            }) : [];
        } catch (e) { return []; }
    }
    const estaGuardado = (id) => leerGuardados().indexOf(id) >= 0;
    function alternarGuardado(id) {
        let ids = leerGuardados();
        if (ids.indexOf(id) >= 0) {
            ids = ids.filter(function (x) { return x !== id; });
            anunciar(t('avisoQuitado'));
        } else {
            ids.push(id);
            anunciar(t('avisoGuardado'));
        }
        escribir(CLAVES.guardados, JSON.stringify(ids));
        actualizarBotonesGuardar();
        document.dispatchEvent(new CustomEvent('guardados-cambiados'));
    }
    function crearBotonGuardar(a) {
        const b = crear('button', {
            type: 'button',
            class: 'btn-guardar',
            'data-id': a.id,
            onclick: function () { alternarGuardado(a.id); }
        });
        pintarBotonGuardar(b);

        return b;
    }
    function pintarBotonGuardar(b) {
        const original = ARTICULOS.find(function (x){
            return x.id === b.dataset.id;});
        if (!original) return;

    const a = localizarArticulo(original, estado.idioma);       
    const guardado = estaGuardado(b.dataset.id);
        b.setAttribute('aria-pressed', String(guardado));
        b.setAttribute('aria-label', t(guardado ? 'quitarAria' : 'guardarAria', { t: a.titulo }));
        b.textContent = (guardado ? '\u2605 ' : '\u2606 ') + t(guardado ? 'guardado' : 'guardar');
    }
    function actualizarBotonesGuardar() {
        $$('.btn-guardar').forEach(pintarBotonGuardar);
    }

    /* ============================================================
     * 8. Resaltado de coincidencias del buscador
     * ============================================================ */
    function terminosDe(q) {
        return normalizar(q).split(/\s+/).filter(Boolean);
    }
    function resaltar(raiz, terminos) {
        if (!terminos.length) { return; }
        const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                return n.parentElement && !n.parentElement.closest('mark, script, style')
                    ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        const nodos = [];
        while (walker.nextNode()) { nodos.push(walker.currentNode); }
        nodos.forEach(function (nodo) {
            const txt = nodo.nodeValue;
            const norm = normalizar(txt);
            if (norm.length !== txt.length) { return; }
            const rangos = [];
            terminos.forEach(function (w) {
                let i = norm.indexOf(w);
                while (i !== -1) { rangos.push([i, i + w.length]); i = norm.indexOf(w, i + w.length); }
            });
            if (!rangos.length) { return; }
            rangos.sort(function (x, y) { return x[0] - y[0]; });
            const unidos = [];
            rangos.forEach(function (r) {
                const ultimo = unidos[unidos.length - 1];
                if (ultimo && r[0] <= ultimo[1]) { ultimo[1] = Math.max(ultimo[1], r[1]); }
                else { unidos.push([r[0], r[1]]); }
            });
            const frag = document.createDocumentFragment();
            let pos = 0;
            unidos.forEach(function (r) {
                if (r[0] > pos) { frag.append(txt.slice(pos, r[0])); }
                frag.append(crear('mark', null, txt.slice(r[0], r[1])));
                pos = r[1];
            });
            if (pos < txt.length) { frag.append(txt.slice(pos)); }
            nodo.replaceWith(frag);
        }); }
    
        /* ============================================================
        * Función adicional: Compartir artículos
        * ============================================================ */
    
        function crearBotonCompartir(a) {
            const b = crear('button', {
                type: 'button',
                class: 'btn-compartir',
                'aria-label': t('compartirAria'),
                onclick: async function () {
                    const url = new URL(
                        './articulo.html?id=' + encodeURIComponent(a.id),
                        window.location.href
                    ).href;

                    try {
                        if (navigator.share) {
                            await navigator.share({
                                title: a.titulo,
                                url: url
                            });
                        } else {
                            await navigator.clipboard.writeText(url);
                            anunciar(t('enlaceCopiado'));
                        }
                    } catch (e) {
                        if (e.name !== 'AbortError') {
                            anunciar(t('errorCompartir'));
                        }
                    }
                }
            });

    b.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18"
             fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"/>
        </svg>
        ${t('compartir')}
    `;

    return b;
}
        /* ============================================================
        * Índice interactivo (con resalte del elemento visible)
        * ============================================================ */
        let observador = null;
        function observarIndice(enlaces, destinos) {
            if (observador) { observador.disconnect(); observador = null; }
            if (!('IntersectionObserver' in window) || !destinos.length) { return; }
            const visibles = new Set();
            observador = new IntersectionObserver(function (entradas) {
                entradas.forEach(function (e) {
                    if (e.isIntersecting) { visibles.add(e.target.id); } else { visibles.delete(e.target.id); }
                });
                let actual = null;
                for (let i = 0; i < destinos.length; i++) {
                    if (visibles.has(destinos[i].id)) { actual = destinos[i].id; break; }
                }
                enlaces.forEach(function (a) {
                    if (actual && a.getAttribute('href') === '#' + actual) { a.setAttribute('aria-current', 'true'); }
                    else { a.removeAttribute('aria-current'); }
                });
            }, { rootMargin: '-100px 0px -55% 0px' });
            destinos.forEach(function (d) { observador.observe(d); });
        }
        function abrirDetallesSegunAncho(detalles) {
            detalles.open = window.matchMedia('(min-width: 801px)').matches;
        }

    /* ============================================================
     * Listados (portada, secciones, buscador, guardados)
     * 6. Filtro por etiquetas  7. Índice  8. Buscador
     * ============================================================ */
    function montarListado(raiz) {
        const seccion = raiz.dataset.seccion || null;
        const soloGuardados = raiz.dataset.guardados === 'true';
        const params = new URLSearchParams(window.location.search);
        const filtro = { q: params.get('q') || '', etiqueta: params.get('etiqueta') || '' };
        const conBuscador = raiz.dataset.buscador !== 'false';
        const portada = raiz.dataset.portada === 'true';

        const formBuscar = crear('form', { class: 'buscador-form', role: 'search' });
        const entrada = crear('input', { type: 'search', id: 'q-' + (seccion || (soloGuardados ? 'guardados' : 'todos')), name: 'q', autocomplete: 'off' });
        entrada.value = filtro.q;
        const etiquetaEntrada = crear('label', { for: entrada.id });
        const botonBuscar = crear('button', { type: 'submit', class: 'btn-secundario' });
        const botonLimpiar = crear('button', { type: 'button', class: 'btn-secundario' });
        formBuscar.append(crear('div', { class: 'campo' }, etiquetaEntrada, entrada), botonBuscar, botonLimpiar);

        const zonaEtiquetas = crear('fieldset', { class: 'filtro-etiquetas' });
        const contador = crear('p', { class: 'contador', role: 'status', 'aria-live': 'polite' });
        const lista = crear('div', { class: 'lista-tarjetas' });
        const indice = crear('aside', { class: 'indice-lateral' });
        const cuerpo = crear('div', { class: 'listado-cuerpo' }, crear('div', null, contador, lista), indice);

        const filtros = crear('div', { class: 'filtros' });
        if (conBuscador) { filtros.append(formBuscar); }
        filtros.append(zonaEtiquetas);
        if (portada) { raiz.replaceChildren(lista); }
        else { raiz.replaceChildren(filtros, cuerpo); }

        function base() {
            let datos = ARTICULOS.map(function (a) {
            return localizarArticulo(a, estado.idioma);
            });
            if (seccion) { datos = datos.filter(function (a) { return a.seccion === seccion; }); }
            if (soloGuardados) {
                const ids = leerGuardados();
                datos = datos.filter(function (a) { return ids.indexOf(a.id) >= 0; });
            }
            return datos.sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
        }

        function coincide(a, terminos) {
            const pajar = normalizar(textoArticulo(a) + ' ' + a.etiquetas.join(' ') + ' ' +
                a.etiquetas.map(nombreEtiqueta).join(' ') + ' ' + a.autor + ' ' + nombreSeccion(a.seccion));
            return terminos.every(function (w) { return pajar.indexOf(w) >= 0; });
        }

        function sincronizarURL() {
            const p = new URLSearchParams();
            if (filtro.q) { p.set('q', filtro.q); }
            if (filtro.etiqueta) { p.set('etiqueta', filtro.etiqueta); }
            const qs = p.toString();
            try {
                window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
            } catch (e) { /* ignorar */ }
        }

        function pintarEtiquetas(datos) {
            const todas = [];
            datos.forEach(function (a) {
                a.etiquetas.forEach(function (e) { if (todas.indexOf(e) < 0) { todas.push(e); } });
            });
            todas.sort();
            if (filtro.etiqueta && todas.indexOf(filtro.etiqueta) < 0) { filtro.etiqueta = ''; }
            const ul = crear('ul', { class: 'lista-etiquetas' });
            const crearChip = function (valor, texto) {
                return crear('li', null, crear('button', {
                    type: 'button',
                    class: 'etiqueta',
                    'aria-pressed': String(filtro.etiqueta === valor),
                    onclick: function () { fijarEtiqueta(valor); }
                }, texto));
            };
            ul.append(crearChip('', t('todas')));
            todas.forEach(function (e) { ul.append(crearChip(e, '#' + nombreEtiqueta(e))); });
            zonaEtiquetas.replaceChildren(crear('legend', null, t('etiquetas')), ul);
        }

        function fijarEtiqueta(valor) {
            filtro.etiqueta = (filtro.etiqueta === valor) ? '' : valor;
            sincronizarURL();
            pintar();
        }

        function crearTarjeta(a) {
            const palabras = contarPalabras(textoArticulo(a));
            const lc = langContenido(a);
            const enlace = './articulo.html?id=' + encodeURIComponent(a.id) +
                (filtro.q ? '&q=' + encodeURIComponent(filtro.q) : '');
            const etiquetas = crear('ul', { class: 'lista-etiquetas' });
            a.etiquetas.forEach(function (e) {
                etiquetas.append(crear('li', null, crear('button', {
                    type: 'button',
                    class: 'etiqueta',
                    'aria-pressed': String(filtro.etiqueta === e),
                    onclick: function () { fijarEtiqueta(e); }
                }, '#' + nombreEtiqueta(e))));
            });
            const tarjeta = crear('article', { class: 'tarjeta', id: 'art-' + a.id },
                // Imagen del artículo
               
                crear('p', { class: 'categoria' }, nombreSeccion(a.seccion)),
                a.imagen ? crear('img', {
                    class: 'tarjeta-imagen',
                    src: a.imagen,
                    alt: a.alt || a.titulo,
                    loading: 'lazy'
                }) : null,
                crear('h2', { class: 'tarjeta-titulo', lang: lc }, crear('a', { href: enlace }, a.titulo)),
                crear('p', { class: 'tarjeta-resumen', lang: lc }, a.resumen),
                crear('p', { class: 'meta' }, textoMeta(palabras)),
                portada ? null : etiquetas,
                crear('div', { class: 'tarjeta-acciones' },
                    crearBotonGuardar(a),
                    crearBotonCompartir(a)));
            resaltar($('.tarjeta-titulo', tarjeta), terminosDe(filtro.q));
            resaltar($('.tarjeta-resumen', tarjeta), terminosDe(filtro.q));
            return tarjeta;
        }

        function pintar() {
            const datosBase = base();
            pintarEtiquetas(datosBase);
            etiquetaEntrada.textContent = t('buscarEtiqueta');
            entrada.setAttribute('placeholder', t('buscarAyuda'));
            botonBuscar.textContent = t('buscar');
            botonLimpiar.textContent = t('limpiar');

            const terminos = terminosDe(filtro.q);
            const visibles = datosBase.filter(function (a) {
                return (!filtro.etiqueta || a.etiquetas.indexOf(filtro.etiqueta) >= 0) && coincide(a, terminos);
            });

            contador.textContent = visibles.length === 1 ? t('resultado1') : t('resultados', { n: visibles.length });
            lista.replaceChildren();
            if (!visibles.length) {
                let mensaje;
                if (soloGuardados && !datosBase.length) {
                    mensaje = crear('div', { class: 'vacio' },
                        crear('p', null, t('sinGuardados')),
                        crear('a', { href: './Principal.html' }, t('explorar')));
                } else {
                    mensaje = crear('div', { class: 'vacio' }, crear('p', null, t('sinResultados')));
                }
                lista.append(mensaje);
            } else {
                visibles.forEach(function (a) { lista.append(crearTarjeta(a)); });
            }

            if (portada) return;

            // Índice automático generado a partir de los artículos visibles
            const ol = crear('ol');
            const enlaces = [];
            visibles.forEach(function (a) {
                const enlace = crear('a', { href: '#art-' + a.id, lang: langContenido(a) }, a.titulo);
                enlaces.push(enlace);
                ol.append(crear('li', null, enlace));
            });
            const detalles = crear('details', { class: 'indice' },
                crear('summary', null, t('indice')),
                crear('nav', { 'aria-label': t('indiceNav') }, ol));
            indice.replaceChildren(detalles);
            indice.hidden = !visibles.length;
            abrirDetallesSegunAncho(detalles);
            observarIndice(enlaces, $$('.tarjeta', lista));
            document.dispatchEvent(new CustomEvent('contenido-renderizado'));
        }

        formBuscar.addEventListener('submit', function (e) {
            e.preventDefault();
            filtro.q = entrada.value.trim();
            sincronizarURL();
            pintar();
        });
        entrada.addEventListener('input', function () {
            filtro.q = entrada.value.trim();
            sincronizarURL();
            pintar();
        });
        botonLimpiar.addEventListener('click', function () {
            filtro.q = '';
            filtro.etiqueta = '';
            entrada.value = '';
            sincronizarURL();
            pintar();
            entrada.focus();
        });
        document.addEventListener('guardados-cambiados', function () {
            if (soloGuardados) { pintar(); }
        });

        raiz._repintar = pintar;
        pintar();
        if (raiz.dataset.enfocar === 'true') { entrada.focus(); }
    }

    /* ============================================================
     * Página de artículo
     * ============================================================ */
    function montarArticulo(raiz) {
        const params = new URLSearchParams(window.location.search);
        const original = ARTICULOS.find(function (x) {
            return x.id === params.get('id');
        });

        const a = localizarArticulo(original, estado.idioma);        const cuerpo = $('#art-cuerpo', raiz);
        const lc = langContenido(a);
        if (!a) {
            $('#art-titulo', raiz).textContent = t('noEncontrado');
            cuerpo.replaceChildren(crear('p', null, crear('a', { href: './Principal.html' }, t('volver'))));
            return;
        }
        document.title = 'ÉTER - ' + a.titulo;

        $('#art-categoria', raiz).textContent = nombreSeccion(a.seccion);
        const titulo = $('#art-titulo', raiz);
        titulo.textContent = a.titulo;
        if (lc) { titulo.setAttribute('lang', lc); } else { titulo.removeAttribute('lang'); }
        const resumen = $('#art-resumen', raiz);
        resumen.textContent = a.resumen;
        if (lc) { resumen.setAttribute('lang', lc); } else { resumen.removeAttribute('lang'); }

        // Cuerpo del artículo
        const fechaTxt = new Date(a.fecha + 'T00:00:00').toLocaleDateString(estado.idioma,
            { year: 'numeric', month: 'long', day: 'numeric' });
        cuerpo.replaceChildren();
        // Imagen principal del artículo
        if (a.imagen) {
            cuerpo.append(crear('img', {
                class: 'articulo-imagen',
                src: a.imagen,
                alt: a.alt || a.titulo
            }));
        }
        if (lc) { cuerpo.setAttribute('lang', lc); } else { cuerpo.removeAttribute('lang'); }
        a.secciones.forEach(function (s, i) {
            cuerpo.append(crear('h2', { id: 'sec-' + (i + 1) }, s.titulo));
            s.parrafos.forEach(function (p) { cuerpo.append(crear('p', null, p)); });
        });

        // 4. Tiempo de lectura calculado dinámicamente sobre el texto mostrado
        const palabras = contarPalabras(cuerpo.textContent);
        $('#art-meta', raiz).textContent = t('por') + ' ' + a.autor + ' \u00b7 ' + fechaTxt + ' \u00b7 ' + textoMeta(palabras);

        // Etiquetas (enlazan al buscador filtrado)
        const etiquetas = $('#art-etiquetas', raiz);
        etiquetas.replaceChildren();
        a.etiquetas.forEach(function (e) {
            etiquetas.append(crear('li', null, crear('button', {
                type: 'button',
                class: 'etiqueta',
                'aria-pressed': 'false',
                onclick: function () { window.location.href = './buscador.html?etiqueta=' + encodeURIComponent(e); }
            }, '#' + nombreEtiqueta(e))));
        });

        // 5. Guardar
        $('#art-acciones', raiz).replaceChildren(crearBotonGuardar(a),crearBotonCompartir(a));

        // 7. Índice automático con los subtítulos (h2)
        const ol = $('#art-indice');
        ol.replaceChildren();
        const enlaces = [];
        $$('h2', cuerpo).forEach(function (h) {
            const enlace = crear('a', { href: '#' + h.id }, h.textContent);
            enlaces.push(enlace);
            ol.append(crear('li', null, enlace));
        });
        $('#art-indice-titulo').textContent = t('indiceArticulo');
        const detalles = $('#art-detalles');
        abrirDetallesSegunAncho(detalles);
        observarIndice(enlaces, $$('h2', cuerpo));

        // 8. Resaltar la búsqueda que trajo al lector
        resaltar(cuerpo, terminosDe(params.get('q') || ''));
        if (lc) { $('#art-indice').setAttribute('lang', lc); } else { $('#art-indice').removeAttribute('lang'); }

        $('#herramientas-lectura').setAttribute('aria-label', t('herramientas'));
        document.dispatchEvent(new CustomEvent('contenido-renderizado'));
    }

    /* ============================================================
     * Inicio
     * ============================================================ */
    function renderizarTodo() {
        $$('.listado').forEach(function (l) { if (l._repintar) { l._repintar(); } });
        const art = $('#articulo');
        if (art) { montarArticulo(art); }
        actualizarBotonesGuardar();
        $$('[data-t]').forEach(function (e) { e.textContent = t(e.dataset.t); });
        const barra = $('.progreso');
        if (barra) { barra.setAttribute('aria-label', t('progreso')); }
        document.dispatchEvent(new CustomEvent('eter-renderizado'));

    }

    function iniciar() {
        document.documentElement.lang = estado.idioma;
        aplicarTema();
        aplicarTam();
        montarPanelAjustes();
        const herr = $('#herramientas-lectura');
        if (herr) { montarControles(herr, false); }
        actualizarControles();
        traducirEstatico();
        $$('.listado').forEach(montarListado);
        const art = $('#articulo');
        if (art) { montarArticulo(art); }
        montarProgreso();
        const barra = $('.progreso');
        if (barra) { barra.setAttribute('aria-label', t('progreso')); }
    }

    window.ETER = {
    t: t,
    estado: estado,
    leer: leer,
    escribir: escribir,
    leerGuardados: leerGuardados
};

/* iniciar al cargar la página */
iniciar();

})();
