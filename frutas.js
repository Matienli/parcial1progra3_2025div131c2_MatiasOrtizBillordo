// Array de objetos con 12 frutas
const frutas = [
    {
        id: 1,
        nombre: "arandano",
        precio: 5000,
        rutaImagen: "img/arandano.jpg"
    },
    {
        id: 2,
        nombre: "banana",
        precio: 1000,
        rutaImagen: "img/banana.jpg"
    },
    {
        id: 3,
        nombre: "frambuesa",
        precio: 4000,
        rutaImagen: "img/frambuesa.png"
    },
    {
        id: 4,
        nombre: "frutilla",
        precio: 3000,
        rutaImagen: "img/frutilla.jpg"
    },
    {
        id: 5,
        nombre: "kiwi",
        precio: 2000,
        rutaImagen: "img/kiwi.jpg"
    },
    {
        id: 6,
        nombre: "mandarina",
        precio: 800,
        rutaImagen: "img/mandarina.jpg"
    },
    {
        id: 7,
        nombre: "manzana",
        precio: 1500,
        rutaImagen: "img/manzana.jpg"
    },
    {
        id: 8,
        nombre: "naranja",
        precio: 9000,
        rutaImagen: "img/naranja.jpg"
    },
    {
        id: 9,
        nombre: "pera",
        precio: 2500,
        rutaImagen: "img/pera.jpg"
    },
    {
        id: 10,
        nombre: "anana",
        precio: 3000,
        rutaImagen: "img/anana.jpg"
    },
    {
        id: 11,
        nombre: "pomelo-amarillo",
        precio: 2000,
        rutaImagen: "img/pomelo-amarillo.jpg"
    },
    {
        id: 12,
        nombre: "pomelo-rojo",
        precio: 2000,
        rutaImagen: "img/pomelo-rojo.jpg"
    },
];

// Objeto alumno con datos personales
const alumno = {
    dni: "47012974",
    nombre: "Matias",
    apellido: "Ortiz Billordo"
};

// Función para imprimir datos del alumno
function imprimirDatosAlumno() {
    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
    
    // Buscar el elemento nav en el HTML
    const nav = document.querySelector('nav');
    
    if (nav) {
        // Crear un elemento para mostrar el nombre del alumno
        const nombreAlumno = document.createElement('div');
        nombreAlumno.innerHTML = `<strong>${alumno.nombre} ${alumno.apellido}</strong>`;
        nombreAlumno.style.color = 'white';
        nombreAlumno.style.fontSize = '14px';
        nombreAlumno.style.marginTop = '5px';
        
        // Agregar el nombre al nav
        nav.appendChild(nombreAlumno);
    } else {
        console.log("No se encontró el elemento nav en el HTML");
    }
}

// Función para mostrar productos en pantalla
function mostrarProductosEnPantalla() {
    // Buscar el contenedor donde se mostrarán los productos
    const contenedor = document.getElementById('contenedor-productos');
    
    if (!contenedor) {
        console.log("No se encontró el elemento con id 'contenedor-productos'");
        return;
    }
    
    // Limpiar el contenedor antes de agregar productos
    contenedor.innerHTML = '';
    
    // Iterar sobre cada fruta y crear su tarjeta
    frutas.forEach(fruta => {
        // Crear el div contenedor
        const cardProducto = document.createElement('div');
        cardProducto.className = 'card-producto';
        
        // Crear la estructura HTML para cada producto
        cardProducto.innerHTML = `
            <img src="${fruta.rutaImagen}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>$${fruta.precio}</p>
            <button onclick="agregarAlCarrito(${fruta.id})">Agregar al carrito</button>
        `;
        
        // Agregar la tarjeta al contenedor
        contenedor.appendChild(cardProducto);
    });
    
    console.log(`${frutas.length} productos mostrados en pantalla`);
}

// Array para almacenar productos del carrito
let carrito = [];

// Función para guardar el carrito en localStorage
function guardarCarritoEnLocalStorage() {
    try {
        localStorage.setItem('carrito', JSON.stringify(carrito));
        console.log('Carrito guardado en localStorage');
    } catch (error) {
        console.error('Error al guardar el carrito en localStorage:', error);
    }
}

// Función para cargar el carrito desde localStorage
function cargarCarritoDesdeLocalStorage() {
    try {
        const carritoGuardado = localStorage.getItem('carrito');
        if (carritoGuardado) {
            carrito = JSON.parse(carritoGuardado);
            console.log('Carrito cargado desde localStorage:', carrito);
            return true;
        }
    } catch (error) {
        console.error('Error al cargar el carrito desde localStorage:', error);
    }
    return false;
}

// Función para agregar producto al carrito
function agregarAlCarrito(idProducto) {
    const producto = buscarFrutaPorId(idProducto);
    if (producto) {
        // Verificar si el producto ya está en el carrito
        const productoExistente = carrito.find(item => item.id === idProducto);
        
        if (productoExistente) {
            productoExistente.cantidad += 1;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }
        
        // Guardar en localStorage después de agregar
        guardarCarritoEnLocalStorage();
        
        actualizarCarrito();
        console.log(`Producto agregado al carrito: ${producto.nombre} - $${producto.precio} (Cantidad: ${productoExistente ? productoExistente.cantidad : 1})`);
    }
}

// Función para mostrar el carrito en consola
function mostrarCarrito() {
    console.log("=== CARRITO DE COMPRAS ===");
    if (carrito.length === 0) {
        console.log("El carrito está vacío");
    } else {
        carrito.forEach((item, index) => {
            console.log(`${index + 1}. ${item.nombre} - $${item.precio} (Cantidad: ${item.cantidad})`);
        });
        
        const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        console.log(`Total: $${total}`);
    }
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const listaCarrito = document.getElementById('lista-carrito');
    const contadorCarrito = document.getElementById('contador-carrito');
    const totalPrecio = document.getElementById('total-precio');
    
    if (!listaCarrito || !contadorCarrito || !totalPrecio) return;
    
    // Limpiar lista
    listaCarrito.innerHTML = '';
    
    // Contar total de productos (suma de todas las cantidades)
    const totalProductos = carrito.reduce((total, item) => total + item.cantidad, 0);
    contadorCarrito.textContent = totalProductos;
    
    // Mostrar productos en el carrito usando la estructura <li> requerida
    carrito.forEach(item => {
        const liItem = document.createElement('li');
        liItem.className = 'bloque-item';
        
        // Mostrar cantidad si es mayor a 1
        const cantidadTexto = item.cantidad > 1 ? ` (${item.cantidad})` : '';
        
        liItem.innerHTML = `
            <div class="item-info">
                <p class="nombre-item">${item.nombre}${cantidadTexto} - $${item.precio}</p>
            </div>
            <div class="item-controls">
                <button class="boton-disminuir" onclick="disminuirCantidad(${item.id})" title="Disminuir cantidad">-</button>
                <span class="cantidad-display">${item.cantidad}</span>
                <button class="boton-aumentar" onclick="agregarAlCarrito(${item.id})" title="Aumentar cantidad">+</button>
                <button class="boton-eliminar" onclick="eliminarProducto(${item.id})" title="Eliminar completamente">Eliminar</button>
            </div>
        `;
        listaCarrito.appendChild(liItem);
    });
    
    // Calcular total
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    totalPrecio.textContent = total;
    
    // Mostrar carrito en consola cada vez que se actualiza
    mostrarCarrito();
}

// Función para disminuir cantidad de producto en el carrito
function disminuirCantidad(idProducto) {
    const producto = buscarFrutaPorId(idProducto);
    if (producto) {
        const index = carrito.findIndex(item => item.id === idProducto);
        if (index !== -1) {
            const item = carrito[index];
            
            if (item.cantidad > 1) {
                // Si hay más de 1, disminuir la cantidad
                item.cantidad -= 1;
                console.log(`Cantidad disminuida: ${item.nombre} - Cantidad: ${item.cantidad}`);
            } else {
                // Si solo hay 1, eliminar completamente del carrito
                carrito.splice(index, 1);
                console.log(`Producto eliminado completamente del carrito: ${item.nombre}`);
            }
            
            // Guardar en localStorage después del cambio
            guardarCarritoEnLocalStorage();
            
            actualizarCarrito();
        } else {
            console.log(`El producto ${producto.nombre} no está en el carrito`);
        }
    }
}

// Función para eliminar producto del carrito (función principal)
function eliminarProducto(idProducto) {
    const producto = buscarFrutaPorId(idProducto);
    if (producto) {
        const index = carrito.findIndex(item => item.id === idProducto);
        if (index !== -1) {
            const productoEliminado = carrito[index];
            carrito.splice(index, 1);
            
            // Guardar en localStorage después de eliminar
            guardarCarritoEnLocalStorage();
            
            actualizarCarrito();
            console.log(`Producto eliminado completamente del carrito: ${productoEliminado.nombre} - $${productoEliminado.precio}`);
        } else {
            console.log(`El producto ${producto.nombre} no está en el carrito`);
        }
    }
}

// Función para eliminar producto del carrito (función auxiliar - mantengo para compatibilidad)
function eliminarDelCarrito(idProducto) {
    eliminarProducto(idProducto);
}

// Función para vaciar carrito
function vaciarCarrito() {
    carrito = [];
    
    // Guardar en localStorage después de vaciar
    guardarCarritoEnLocalStorage();
    
    actualizarCarrito();
    console.log('Carrito vaciado');
}

// Función para filtrar productos
function filtrarProductos(textoBusqueda) {
    const contenedor = document.getElementById('contenedor-productos');
    
    if (!contenedor) {
        console.log("No se encontró el elemento con id 'contenedor-productos'");
        return;
    }
    
    // Si no hay texto de búsqueda, mostrar todos los productos
    if (!textoBusqueda || textoBusqueda.trim() === '') {
        mostrarProductosEnPantalla();
        return;
    }
    
    // Filtrar frutas que coincidan con el texto de búsqueda
    const frutasFiltradas = frutas.filter(fruta => 
        fruta.nombre.toLowerCase().includes(textoBusqueda.toLowerCase())
    );
    
    // Limpiar el contenedor
    contenedor.innerHTML = '';
    
    // Mostrar solo las frutas filtradas
    frutasFiltradas.forEach(fruta => {
        const cardProducto = document.createElement('div');
        cardProducto.className = 'card-producto';
        
        cardProducto.innerHTML = `
            <img src="${fruta.rutaImagen}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>$${fruta.precio}</p>
            <button onclick="agregarAlCarrito(${fruta.id})">Agregar a carrito</button>
        `;
        
        contenedor.appendChild(cardProducto);
    });
    
    console.log(`Mostrando ${frutasFiltradas.length} productos filtrados para: "${textoBusqueda}"`);
}

// Función para configurar el filtro de búsqueda
function configurarFiltro() {
    const searchBar = document.querySelector('.search-bar');
    
    if (searchBar) {
        // Agregar event listener para el evento 'input' (se dispara al escribir)
        searchBar.addEventListener('input', function(event) {
            const textoBusqueda = event.target.value;
            filtrarProductos(textoBusqueda);
        });
        
        console.log('Filtro de búsqueda configurado correctamente');
    } else {
        console.log('No se encontró el campo de búsqueda');
    }
}

// Variable para mantener el orden actual
let ordenActual = 'original';

// Función para ordenar productos por nombre
function ordenarPorNombre() {
    // Crear una copia del array original para no modificar el original
    const frutasOrdenadas = [...frutas].sort((a, b) => {
        return a.nombre.toLowerCase().localeCompare(b.nombre.toLowerCase());
    });
    
    mostrarProductosOrdenados(frutasOrdenadas);
    ordenActual = 'nombre';
    actualizarBotonActivo('ordenar-nombre');
    console.log('Productos ordenados por nombre');
}

// Función para ordenar productos por precio (menor a mayor)
function ordenarPorPrecio() {
    // Crear una copia del array original para no modificar el original
    const frutasOrdenadas = [...frutas].sort((a, b) => {
        return a.precio - b.precio;
    });
    
    mostrarProductosOrdenados(frutasOrdenadas);
    ordenActual = 'precio';
    actualizarBotonActivo('ordenar-precio');
    console.log('Productos ordenados por precio (menor a mayor)');
}

// Función para mostrar productos ordenados
function mostrarProductosOrdenados(frutasOrdenadas) {
    const contenedor = document.getElementById('contenedor-productos');
    
    if (!contenedor) {
        console.log("No se encontró el elemento con id 'contenedor-productos'");
        return;
    }
    
    // Limpiar el contenedor
    contenedor.innerHTML = '';
    
    // Mostrar los productos ordenados
    frutasOrdenadas.forEach(fruta => {
        const cardProducto = document.createElement('div');
        cardProducto.className = 'card-producto';
        
        cardProducto.innerHTML = `
            <img src="${fruta.rutaImagen}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>$${fruta.precio}</p>
            <button onclick="agregarAlCarrito(${fruta.id})">Agregar a carrito</button>
        `;
        
        contenedor.appendChild(cardProducto);
    });
}

// Función para actualizar el botón activo
function actualizarBotonActivo(botonActivo) {
    // Remover clase activo de todos los botones
    document.querySelectorAll('.btn-ordenar').forEach(boton => {
        boton.classList.remove('activo');
    });
    
    // Agregar clase activo al botón seleccionado
    const boton = document.getElementById(botonActivo);
    if (boton) {
        boton.classList.add('activo');
    }
}

// Función para configurar los botones de ordenamiento
function configurarOrdenamiento() {
    const btnOrdenarNombre = document.getElementById('ordenar-nombre');
    const btnOrdenarPrecio = document.getElementById('ordenar-precio');
    
    if (btnOrdenarNombre) {
        btnOrdenarNombre.addEventListener('click', ordenarPorNombre);
    }
    
    if (btnOrdenarPrecio) {
        btnOrdenarPrecio.addEventListener('click', ordenarPorPrecio);
    }
    
    console.log('Botones de ordenamiento configurados');
}

// Función inicializadora
function init() {
    // Mostrar las frutas en consola
    mostrarFrutas();
    
    // Imprimir datos del alumno
    imprimirDatosAlumno();
    
    // Mostrar productos en pantalla
    mostrarProductosEnPantalla();
    
    // Configurar el filtro de búsqueda
    configurarFiltro();
    
    // Configurar botones de ordenamiento
    configurarOrdenamiento();
    
    // Cargar carrito desde localStorage al inicio
    const carritoCargado = cargarCarritoDesdeLocalStorage();
    if (carritoCargado) {
        console.log('Carrito restaurado desde localStorage');
    } else {
        console.log('No se encontró carrito en localStorage, iniciando carrito vacío');
    }
    
    // Configurar botón de vaciar carrito
    const btnVaciarCarrito = document.getElementById('vaciar-carrito');
    if (btnVaciarCarrito) {
        btnVaciarCarrito.addEventListener('click', vaciarCarrito);
    }
    
    // Inicializar carrito (esto actualizará la visualización con los datos cargados)
    actualizarCarrito();
}

// Función para mostrar todas las frutas en la consola
function mostrarFrutas() {
    console.log("=== LISTA DE FRUTAS ===");
    frutas.forEach(fruta => {
        console.log(`ID: ${fruta.id} | ${fruta.nombre} | Precio: $${fruta.precio} | Imagen: ${fruta.rutaImagen}`);
    });
}

// Función para buscar una fruta por ID
function buscarFrutaPorId(id) {
    return frutas.find(fruta => fruta.id === id);
}

// Función para buscar frutas por nombre
function buscarFrutaPorNombre(nombre) {
    return frutas.filter(fruta => 
        fruta.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
}

// Función para obtener frutas por rango de precio
function filtrarFrutasPorPrecio(precioMin, precioMax) {
    return frutas.filter(fruta => 
        fruta.precio >= precioMin && fruta.precio <= precioMax
    );
}

// Llamar a la función inicializadora cuando se cargue el archivo
init();

