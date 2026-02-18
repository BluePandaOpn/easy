/**
 * easy.js v0.2.0
 * Mini‑framework diseñado para simplificar JavaScript
 * Fácil para principiantes, potente para avanzados.
 * 
 * Autor: Amin
 * Licencia: MIT
 * 
 * Características:
 * - API intuitiva y consistente
 * - Manejo seguro de errores
 * - Utilidades DOM simplificadas
 * - Sistema de eventos optimizado
 * - Almacenamiento local tipado
 * - Herramientas avanzadas de desarrollo
 */

/* ============================================================
   CONFIGURACIÓN Y UTILIDADES PRIVADAS
   ============================================================ */

const EZ_CONFIG = {
    debug: false,
    version: '0.2.0'
};

/**
 * Sistema interno de logging para debugging
 * @private
 */
const _log = {
    info: (...args) => EZ_CONFIG.debug && console.log('[easy.js]', ...args),
    warn: (...args) => EZ_CONFIG.debug && console.warn('[easy.js]', ...args),
    error: (...args) => console.error('[easy.js]', ...args)
};

/* ============================================================
   UTILIDADES BÁSICAS
   ============================================================ */

/**
 * Imprime uno o múltiples mensajes en la consola
 * @param {...any} msgs - Mensajes a mostrar
 * @returns {void}
 * 
 * @example
 * print("Hola mundo");
 * print("Usuario:", user, "Edad:", 25);
 */
export const print = (...msgs) => console.log(...msgs);

/**
 * Muestra un cuadro de diálogo para pedir información al usuario
 * @param {string} message - Texto a mostrar
 * @param {string} defaultValue - Valor por defecto (opcional)
 * @returns {string|null} Texto ingresado o null si cancela
 * 
 * @example
 * const nombre = ask("¿Cómo te llamas?");
 * const edad = ask("¿Edad?", "18");
 */
export const ask = (message, defaultValue = '') => prompt(message, defaultValue);

/**
 * Devuelve un valor seguro: si es null o undefined, usa el fallback
 * @param {any} value - Valor a comprobar
 * @param {any} fallback - Valor por defecto
 * @returns {any} Valor seguro
 * 
 * @example
 * const user = safe(apiResponse, { name: "Invitado" });
 * const count = safe(items?.length, 0);
 */
export const safe = (value, fallback = null) => 
    value === undefined || value === null ? fallback : value;

/**
 * Muestra una alerta al usuario
 * @param {string} message - Mensaje a mostrar
 * @returns {void}
 * 
 * @example
 * alert("Operación completada con éxito");
 */
export const alert = (message) => window.alert(message);

/**
 * Confirma una acción con el usuario
 * @param {string} message - Mensaje de confirmación
 * @returns {boolean} true si acepta, false si cancela
 * 
 * @example
 * if (confirm("¿Eliminar archivo?")) {
 *   deleteFile();
 * }
 */
export const confirm = (message) => window.confirm(message);

/* ============================================================
   SELECTORES Y DOM - Versión Mejorada
   ============================================================ */

/**
 * Selecciona el primer elemento que coincida con el selector
 * @param {string} selector - Selector CSS
 * @param {HTMLElement} context - Contexto de búsqueda (opcional)
 * @returns {HTMLElement|null} Elemento encontrado o null
 * 
 * @example
 * const header = $('#header');
 * const button = $('.btn-primary', form);
 */
export const $ = (selector, context = document) => 
    context.querySelector(selector);

/**
 * Selecciona todos los elementos que coincidan con el selector
 * @param {string} selector - Selector CSS
 * @param {HTMLElement} context - Contexto de búsqueda (opcional)
 * @returns {HTMLElement[]} Array de elementos
 * 
 * @example
 * const cards = $$('.card');
 * cards.forEach(card => card.classList.add('destacado'));
 */
export const $$ = (selector, context = document) => 
    [...context.querySelectorAll(selector)];

/**
 * Crea un elemento HTML con propiedades y estilos
 * @param {string} tag - Nombre de la etiqueta
 * @param {Object} props - Propiedades del elemento
 * @param {Object} styles - Estilos CSS (opcional)
 * @returns {HTMLElement} Elemento creado
 * 
 * @example
 * const div = el('div', { 
 *   innerText: 'Hola', 
 *   className: 'caja',
 *   id: 'miDiv'
 * }, {
 *   color: 'red',
 *   fontSize: '16px'
 * });
 */
export const el = (tag, props = {}, styles = {}) => {
    const element = document.createElement(tag);
    
    // Asignar propiedades
    Object.assign(element, props);
    
    // Asignar dataset si existe
    if (props.dataset) {
        Object.assign(element.dataset, props.dataset);
    }
    
    // Asignar estilos
    Object.assign(element.style, styles);
    
    return element;
};

/**
 * Añade un elemento hijo a un padre
 * @param {HTMLElement} parent - Elemento padre
 * @param {HTMLElement|string} child - Elemento o texto a añadir
 * @returns {HTMLElement} Elemento añadido
 * 
 * @example
 * const container = $('#container');
 * add(container, el('p', { innerText: 'Nuevo texto' }));
 * add(container, 'Texto plano');
 */
export const add = (parent, child) => {
    if (typeof child === 'string') {
        return parent.appendChild(document.createTextNode(child));
    }
    return parent.appendChild(child);
};

/**
 * Elimina un elemento del DOM
 * @param {HTMLElement|string} element - Elemento o selector a eliminar
 * @returns {boolean} true si se eliminó, false si no
 * 
 * @example
 * remove('#elemento-temp');
 * remove(document.querySelector('.modal'));
 */
export const remove = (element) => {
    const el = typeof element === 'string' ? $(element) : element;
    if (el && el.parentNode) {
        el.parentNode.removeChild(el);
        return true;
    }
    return false;
};

/**
 * Vacía el contenido de un elemento
 * @param {HTMLElement|string} element - Elemento o selector a vaciar
 * @returns {boolean} true si se vació, false si no
 * 
 * @example
 * empty('#lista');
 * empty(document.querySelector('.contenedor'));
 */
export const empty = (element) => {
    const el = typeof element === 'string' ? $(element) : element;
    if (el) {
        el.innerHTML = '';
        return true;
    }
    return false;
};

/**
 * Añade múltiples elementos hijos
 * @param {HTMLElement} parent - Elemento padre
 * @param {...(HTMLElement|string)} children - Elementos a añadir
 * @returns {HTMLElement} Elemento padre
 * 
 * @example
 * addAll(container,
 *   el('h1', { innerText: 'Título' }),
 *   el('p', { innerText: 'Texto' }),
 *   'Texto adicional'
 * );
 */
export const addAll = (parent, ...children) => {
    children.forEach(child => add(parent, child));
    return parent;
};

/**
 * Renderiza HTML directamente en un elemento
 * @param {HTMLElement|string} target - Elemento destino
 * @param {string} html - HTML a renderizar
 * @returns {boolean} true si se renderizó, false si no
 * 
 * @example
 * render('#app', '<h1>Hola Mundo</h1>');
 */
export const render = (target, html) => {
    const el = typeof target === 'string' ? $(target) : target;
    if (el) {
        el.innerHTML = html;
        return true;
    }
    return false;
};

/* ============================================================
   CLASES Y ATRIBUTOS
   ============================================================ */

/**
 * Añade clases a un elemento
 * @param {HTMLElement|string} element - Elemento o selector
 * @param {...string} classes - Clases a añadir
 * @returns {boolean} true si se añadieron, false si no
 * 
 * @example
 * addClass('#btn', 'btn-primary', 'active');
 */
export const addClass = (element, ...classes) => {
    const el = typeof element === 'string' ? $(element) : element;
    if (el) {
        el.classList.add(...classes);
        return true;
    }
    return false;
};

/**
 * Elimina clases de un elemento
 * @param {HTMLElement|string} element - Elemento o selector
 * @param {...string} classes - Clases a eliminar
 * @returns {boolean} true si se eliminaron, false si no
 */
export const removeClass = (element, ...classes) => {
    const el = typeof element === 'string' ? $(element) : element;
    if (el) {
        el.classList.remove(...classes);
        return true;
    }
    return false;
};

/**
 * Alterna una clase en un elemento
 * @param {HTMLElement|string} element - Elemento o selector
 * @param {string} className - Clase a alternar
 * @returns {boolean} true si se alternó, false si no
 */
export const toggleClass = (element, className) => {
    const el = typeof element === 'string' ? $(element) : element;
    if (el) {
        return el.classList.toggle(className);
    }
    return false;
};

/**
 * Verifica si un elemento tiene una clase
 * @param {HTMLElement|string} element - Elemento o selector
 * @param {string} className - Clase a verificar
 * @returns {boolean} true si tiene la clase
 */
export const hasClass = (element, className) => {
    const el = typeof element === 'string' ? $(element) : element;
    return el ? el.classList.contains(className) : false;
};

/* ============================================================
   EVENTOS - Sistema Mejorado
   ============================================================ */

/**
 * Añade un evento a un elemento
 * @param {HTMLElement|string} target - Elemento o selector
 * @param {string} event - Nombre del evento
 * @param {Function} handler - Función manejadora
 * @param {Object} options - Opciones del evento (opcional)
 * @returns {Function} Función para remover el evento
 * 
 * @example
 * const off = on('#btn', 'click', () => print('Click'));
 * // Para remover: off()
 */
export const on = (target, event, handler, options = {}) => {
    const element = typeof target === 'string' ? $(target) : target;
    
    if (!element) {
        _log.warn(`Elemento no encontrado: ${target}`);
        return () => {};
    }
    
    element.addEventListener(event, handler, options);
    
    // Retornar función para limpiar
    return () => element.removeEventListener(event, handler, options);
};

/**
 * Atajo para eventos click
 * @param {HTMLElement|string} target - Elemento o selector
 * @param {Function} handler - Función manejadora
 * @returns {Function} Función para remover el evento
 * 
 * @example
 * onClick('#btn', (e) => print('Click!'));
 */
export const onClick = (target, handler) => on(target, 'click', handler);

/**
 * Añade evento que se ejecuta una sola vez
 * @param {HTMLElement|string} target - Elemento o selector
 * @param {string} event - Nombre del evento
 * @param {Function} handler - Función manejadora
 * @returns {Function} Función para remover el evento
 */
export const once = (target, event, handler) => 
    on(target, event, handler, { once: true });

/**
 * Añade múltiples eventos a un elemento
 * @param {HTMLElement|string} target - Elemento o selector
 * @param {Object} events - Objeto con eventos y handlers
 * @returns {Function[]} Array de funciones para remover eventos
 * 
 * @example
 * onAll('#input', {
 *   'click': () => print('click'),
 *   'focus': () => print('focus'),
 *   'blur': () => print('blur')
 * });
 */
export const onAll = (target, events) => {
    return Object.entries(events).map(([event, handler]) => 
        on(target, event, handler)
    );
};

/**
 * Delega eventos a elementos dinámicos
 * @param {HTMLElement|string} parent - Elemento padre
 * @param {string} selector - Selector de los elementos dinámicos
 * @param {string} event - Nombre del evento
 * @param {Function} handler - Función manejadora
 * @returns {Function} Función para remover el evento
 * 
 * @example
 * delegate('#lista', '.item', 'click', (e) => {
 *   print('Item clickeado:', e.target);
 * });
 */
export const delegate = (parent, selector, event, handler) => {
    return on(parent, event, (e) => {
        if (e.target.matches(selector)) {
            handler(e);
        }
    });
};

/* ============================================================
   ASINCRONÍA - Sistema Mejorado
   ============================================================ */

/**
 * Ejecuta una función async sin try/catch
 * @param {Function} fn - Función a ejecutar
 * @returns {Promise<[any, Error|null]>} [resultado, error]
 * 
 * @example
 * const [data, error] = await attempt(() => loadJSON('/api/data'));
 * if (error) print('Error:', error);
 */
export const attempt = async (fn) => {
    try {
        const result = await (typeof fn === 'function' ? fn() : fn);
        return [result, null];
    } catch (err) {
        _log.error('Error en attempt:', err);
        return [null, err];
    }
};

/**
 * Carga un JSON desde una URL
 * @param {string} url - URL del JSON
 * @param {Object} options - Opciones de fetch (opcional)
 * @returns {Promise<any>} Datos parseados
 * 
 * @example
 * const data = await loadJSON('/api/users');
 * const posts = await loadJSON('/api/posts', { method: 'POST', body: data });
 */
export const loadJSON = async (url, options = {}) => {
    const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options
    });
    
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return response.json();
};

/**
 * Carga múltiples JSON en paralelo
 * @param {string[]} urls - URLs a cargar
 * @returns {Promise<Array>} Array de resultados
 * 
 * @example
 * const [users, posts] = await loadAllJSON([
 *   '/api/users',
 *   '/api/posts'
 * ]);
 */
export const loadAllJSON = async (urls) => {
    return Promise.all(urls.map(url => loadJSON(url)));
};

/**
 * Delay/Wait asíncrono
 * @param {number} ms - Milisegundos a esperar
 * @returns {Promise<void>}
 * 
 * @example
 * await wait(1000); // Espera 1 segundo
 */
export const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/* ============================================================
   ALMACENAMIENTO LOCAL - Sistema Mejorado
   ============================================================ */

/**
 * Guarda un valor en localStorage
 * @param {string} key - Clave
 * @param {any} value - Valor a guardar
 * @returns {boolean} true si se guardó correctamente
 * 
 * @example
 * save('usuario', { nombre: 'Amin', edad: 30 });
 * save('token', 'abc123');
 */
export const save = (key, value) => {
    try {
        const serialized = JSON.stringify(value);
        localStorage.setItem(key, serialized);
        _log.info(`Guardado: ${key}`, value);
        return true;
    } catch (err) {
        _log.error(`Error guardando ${key}:`, err);
        return false;
    }
};

/**
 * Lee un valor desde localStorage
 * @param {string} key - Clave a leer
 * @param {any} defaultValue - Valor por defecto si no existe
 * @returns {any} Valor leído o defaultValue
 * 
 * @example
 * const user = read('usuario', { nombre: 'Invitado' });
 * const token = read('token');
 */
export const read = (key, defaultValue = null) => {
    try {
        const value = localStorage.getItem(key);
        if (value === null) return defaultValue;
        return JSON.parse(value);
    } catch (err) {
        _log.error(`Error leyendo ${key}:`, err);
        return defaultValue;
    }
};

/**
 * Elimina un valor del localStorage
 * @param {string} key - Clave a eliminar
 * @returns {boolean} true si se eliminó
 */
export const removeStorage = (key) => {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (err) {
        _log.error(`Error eliminando ${key}:`, err);
        return false;
    }
};

/**
 * Limpia todo el localStorage
 * @returns {boolean} true si se limpió
 */
export const clearStorage = () => {
    try {
        localStorage.clear();
        return true;
    } catch (err) {
        _log.error('Error limpiando storage:', err);
        return false;
    }
};

/* ============================================================
   TIPOS Y UTILIDADES AVANZADAS
   ============================================================ */

/**
 * Conjunto de comprobadores de tipo
 * @namespace
 * 
 * @example
 * if (is.str(valor)) { /* ... *\/ }
 * if (is.arr(datos)) { datos.map(...) }
 */
export const is = {
    /** @returns {boolean} true si es string */
    str: (v) => typeof v === 'string',
    
    /** @returns {boolean} true si es número (no NaN) */
    num: (v) => typeof v === 'number' && !isNaN(v),
    
    /** @returns {boolean} true si es función */
    fn: (v) => typeof v === 'function',
    
    /** @returns {boolean} true si es array */
    arr: (v) => Array.isArray(v),
    
    /** @returns {boolean} true si es objeto plano */
    obj: (v) => v && typeof v === 'object' && !Array.isArray(v) && v !== null,
    
    /** @returns {boolean} true si es booleano */
    bool: (v) => typeof v === 'boolean',
    
    /** @returns {boolean} true si es null o undefined */
    nil: (v) => v === null || v === undefined,
    
    /** @returns {boolean} true si existe y no es null/undefined */
    exists: (v) => v !== null && v !== undefined,
    
    /** @returns {boolean} true si es Promise */
    promise: (v) => v && typeof v.then === 'function',
    
    /** @returns {boolean} true si es fecha válida */
    date: (v) => v instanceof Date && !isNaN(v)
};

/**
 * Clona profundamente un objeto
 * @param {any} obj - Objeto a clonar
 * @returns {any} Copia profunda
 * 
 * @example
 * const original = { a: 1, b: { c: 2 } };
 * const copia = clone(original);
 * copia.b.c = 3; // No afecta al original
 */
export const clone = (obj) => {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj);
    if (obj instanceof RegExp) return new RegExp(obj);
    if (Array.isArray(obj)) return obj.map(item => clone(item));
    
    const cloned = {};
    Object.entries(obj).forEach(([key, value]) => {
        cloned[key] = clone(value);
    });
    return cloned;
};

/**
 * Crea una expresión regular legible
 * @param {TemplateStringsArray} strings - Template strings
 * @param {...any} values - Valores a interpolar
 * @returns {RegExp} Expresión regular
 * 
 * @example
 * const digits = re`\d+`;
 * const email = re`^[a-z]+@[a-z]+\.[a-z]+$`;
 * const minMax = re`^.{${min},${max}}$`;
 */
export const re = (strings, ...values) => {
    const pattern = strings.reduce((acc, str, i) => 
        acc + str + (values[i] !== undefined ? values[i] : ''), '');
    return new RegExp(pattern);
};

/**
 * Obtiene el tipo real de un valor
 * @param {any} value - Valor a evaluar
 * @returns {string} Tipo del valor
 * 
 * @example
 * typeOf([]) // 'array'
 * typeOf(null) // 'null'
 * typeOf({}) // 'object'
 */
export const typeOf = (value) => {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (Array.isArray(value)) return 'array';
    if (value instanceof Date) return 'date';
    if (value instanceof RegExp) return 'regexp';
    return typeof value;
};

/**
 * Combina objetos profundamente
 * @param {...Object} objects - Objetos a combinar
 * @returns {Object} Objeto combinado
 * 
 * @example
 * const config = merge(
 *   { theme: 'light', version: 1 },
 *   { theme: 'dark', debug: true }
 * ); // { theme: 'dark', version: 1, debug: true }
 */
export const merge = (...objects) => {
    return objects.reduce((result, obj) => {
        Object.entries(obj || {}).forEach(([key, value]) => {
            if (is.obj(value) && is.obj(result[key])) {
                result[key] = merge(result[key], value);
            } else {
                result[key] = value;
            }
        });
        return result;
    }, {});
};

/**
 * Formatea texto con placeholders
 * @param {string} template - Texto con {placeholders}
 * @param {Object} values - Valores para reemplazar
 * @returns {string} Texto formateado
 * 
 * @example
 * format('Hola {nombre}, tienes {edad} años', {
 *   nombre: 'Ana',
 *   edad: 25
 * }); // 'Hola Ana, tienes 25 años'
 */
export const format = (template, values) => {
    return template.replace(/{(\w+)}/g, (_, key) => 
        values[key] !== undefined ? values[key] : `{${key}}`
    );
};

/* ============================================================
   MANEJO DE ERRORES
   ============================================================ */

/**
 * Crea un resultado con manejo de errores
 * @template T
 * @param {T} data - Datos
 * @param {Error|null} error - Error
 * @returns {{ data: T, error: Error|null, ok: boolean }}
 * 
 * @example
 * const result = resultWithError(user, null);
 * if (result.ok) print(result.data);
 */
export const resultWithError = (data, error) => ({
    data,
    error,
    ok: !error
});

/**
 * Intenta ejecutar una función y devuelve resultado con error
 * @param {Function} fn - Función a ejecutar
 * @returns {Object} Resultado con error
 * 
 * @example
 * const res = tryCatch(() => JSON.parse(jsonString));
 * if (res.ok) print(res.data);
 */
export const tryCatch = (fn) => {
    try {
        const data = fn();
        return resultWithError(data, null);
    } catch (error) {
        return resultWithError(null, error);
    }
};

/* ============================================================
   MÉTODOS DE ARRAY UTILITARIOS
   ============================================================ */

/**
 * Agrupa un array por una clave
 * @param {Array} array - Array a agrupar
 * @param {Function|string} key - Clave o función de agrupación
 * @returns {Object} Objeto agrupado
 * 
 * @example
 * groupBy(users, 'role')
 * groupBy(products, p => p.category)
 */
export const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const groupKey = typeof key === 'function' ? key(item) : item[key];
        if (!result[groupKey]) result[groupKey] = [];
        result[groupKey].push(item);
        return result;
    }, {});
};

/**
 * Ordena un array por una propiedad
 * @param {Array} array - Array a ordenar
 * @param {string} key - Propiedad para ordenar
 * @param {string} order - 'asc' o 'desc'
 * @returns {Array} Array ordenado
 * 
 * @example
 * sortBy(users, 'name', 'asc')
 * sortBy(products, 'price', 'desc')
 */
export const sortBy = (array, key, order = 'asc') => {
    const sorted = [...array].sort((a, b) => {
        if (a[key] < b[key]) return -1;
        if (a[key] > b[key]) return 1;
        return 0;
    });
    return order === 'desc' ? sorted.reverse() : sorted;
};

/**
 * Elimina duplicados de un array
 * @param {Array} array - Array a procesar
 * @param {Function|string} key - Clave para comparar
 * @returns {Array} Array sin duplicados
 * 
 * @example
 * unique([1,2,2,3,3,4]) // [1,2,3,4]
 * unique(users, 'id')
 */
export const unique = (array, key) => {
    if (!key) return [...new Set(array)];
    
    const seen = new Set();
    return array.filter(item => {
        const value = typeof key === 'function' ? key(item) : item[key];
        if (seen.has(value)) return false;
        seen.add(value);
        return true;
    });
};

/* ============================================================
   UTILIDADES DE OBJETOS
   ============================================================ */

/**
 * Obtiene un valor de un objeto usando notación de puntos
 * @param {Object} obj - Objeto
 * @param {string} path - Ruta (ej: 'user.address.city')
 * @param {any} defaultValue - Valor por defecto
 * @returns {any} Valor encontrado
 * 
 * @example
 * get(user, 'profile.address.city', 'No especificada')
 */
export const get = (obj, path, defaultValue = null) => {
    const keys = path.split('.');
    let result = obj;
    
    for (const key of keys) {
        if (result === null || result === undefined) return defaultValue;
        result = result[key];
    }
    
    return result !== undefined ? result : defaultValue;
};

/**
 * Establece un valor en un objeto usando notación de puntos
 * @param {Object} obj - Objeto
 * @param {string} path - Ruta
 * @param {any} value - Valor a establecer
 * @returns {Object} Objeto modificado
 * 
 * @example
 * const user = {};
 * set(user, 'profile.address.city', 'Madrid');
 */
export const set = (obj, path, value) => {
    const keys = path.split('.');
    const lastKey = keys.pop();
    let current = obj;
    
    keys.forEach(key => {
        if (!current[key] || typeof current[key] !== 'object') {
            current[key] = {};
        }
        current = current[key];
    });
    
    current[lastKey] = value;
    return obj;
};

/* ============================================================
   CONFIGURACIÓN
   ============================================================ */

/**
 * Configura easy.js
 * @param {Object} options - Opciones de configuración
 * @param {boolean} options.debug - Activar modo debug
 * 
 * @example
 * setup({ debug: true });
 */
export const setup = (options = {}) => {
    Object.assign(EZ_CONFIG, options);
    if (EZ_CONFIG.debug) {
        print('🔧 easy.js v2.0.0 - Modo debug activado');
    }
};

/* ============================================================
   EXPORTACIÓN DE VERSIÓN
   ============================================================ */

/** Versión del framework */
export const VERSION = EZ_CONFIG.version;

/* ============================================================
   EXPORTACIÓN POR DEFECTO
   ============================================================ */

/**
 * Exportación por defecto con todas las utilidades
 * @namespace EZ
 */
export default {
    // Configuración
    VERSION,
    setup,
    
    // Básicas
    print,
    ask,
    safe,
    alert,
    confirm,
    
    // DOM
    $,
    $$,
    el,
    add,
    addAll,
    remove,
    empty,
    render,
    
    // Clases
    addClass,
    removeClass,
    toggleClass,
    hasClass,
    
    // Eventos
    on,
    onClick,
    once,
    onAll,
    delegate,
    
    // Async
    attempt,
    loadJSON,
    loadAllJSON,
    wait,
    
    // Storage
    save,
    read,
    removeStorage,
    clearStorage,
    
    // Tipos
    is,
    typeOf,
    
    // Utilidades objetos/arrays
    clone,
    merge,
    groupBy,
    sortBy,
    unique,
    get,
    set,
    
    // Errores
    resultWithError,
    tryCatch,
    
    // Formato
    format,
    re
};