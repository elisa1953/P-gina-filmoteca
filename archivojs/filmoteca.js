let filmoteca = {
    peliculas : [
        {nombre: "El Padrino", 
        anioEstreno: 1972, 
        genero: "crimen", 
        descripcion: "Historia de la familia Corleone, una de las más poderosas de la mafia italoamericana y el paso del poder entre Vito Corleone y su hijo Michael",
        caratula: "https://i.pinimg.com/736x/b7/6c/8c/b76c8c1a165c057609773fe5f350344b.jpg",
        valoracion: 0, // Nueva propiedad
    },

        {nombre: "Memórias de África", 
        anioEstreno: 1985, 
        genero: "drama-romance", 
        descripcion: "A principios del Siglo XX, Karen Blixen, una mujer danesa, se establece en Kenia con su infiel esposo. Allí conocerá a un misterioso y solitario cazador.",
        caratula: "https://es.web.img3.acsta.net/pictures/14/03/28/12/29/489691.jpg",
        valoracion: 0, // Nueva propiedad
    },

        {nombre: "Parásitos", 
        anioEstreno: 2019, 
        genero: "drama", 
        descripcion: "Una familia pobre se infiltra en la vida de una rica y esto desencadena eventos inesperados",
        caratula: "https://es.web.img3.acsta.net/c_310_420/pictures/19/09/17/17/13/3740579.jpg",
        valoracion: 0, // Nueva propiedad,
    },
        {nombre: "Matrix", 
        anioEstreno: 1999, 
        genero: "acción-ciencia ficción", 
        descripcion: "El programador informático Thomas Anderson, más conocido en el mundo de los `hacker` como Neo, está en el punto de mira del temible agente Smith. Otros dos piratas informáticos, Trinity y Morfeo, se ponen en contacto con Neo para ayudarlo a escapar. Matrix te posee. Sigue al conejo blanco.",
        caratula: "https://pics.filmaffinity.com/Matrix-735873952-large.jpg",
        valoracion: 0, // Nueva propiedad,
    },    
    ],

    agregarPelicula: function (nombre, anioEstreno, genero, descripcion, caratula){
        
        if (typeof nombre !== "string"){
            console.log (`El nombre de la película debe contener texto`);
            return;
        }
        if (typeof anioEstreno !== "number"){
            console.log (`El año de estreno debe ser un número`);
            return;
        }
        if (typeof caratula !== "string" || caratula.trim() === "") {
        caratula = "https://via.placeholder.com/200x300?text=Sin+imagen";
    }
        this.peliculas.push({nombre, anioEstreno, genero, descripcion, caratula, valoracion: 0});
        this.mostrarPeliculas ();
    },

    mostrarPeliculas: function (){
    let contenedorPeliculas = document.getElementById ("peliculas-container");
    contenedorPeliculas.innerHTML = "";

    
    /*
    <div class="pelicula-card">
        <div class="pelicula-titulo">Titulo</div>
        <div class="pelicula-genero">Género</div>
        <div class="pelicula-descripcion">Titulo</div>
    </div>*/
    
    for(let i=0; i<this.peliculas.length; i++){
        let tarjeta = document.createElement ("div");
        tarjeta.className = "pelicula-card";
        tarjeta.innerHTML = `
            <img class="pelicula-caratula" src="${this.peliculas[i].caratula}" alt="Carátula de ${this.peliculas[i].nombre}">
            <div class="pelicula-titulo">${this.peliculas[i].nombre}</div>
            <div class="pelicula-genero">${this.peliculas[i].genero}</div>
            <div class="pelicula-descripcion">${this.peliculas[i].descripcion}</div>
            <div class="pelicula-valoracion" data-index="${i}">
                ${this.generarEstrellas(this.peliculas[i].valoracion)}
            </div>
        `;
        contenedorPeliculas.appendChild (tarjeta);
    }
    // Añade eventos a las estrellas
        document.querySelectorAll('.pelicula-valoracion').forEach(div => {
            div.addEventListener('click', (e) => {
                if (e.target.classList.contains('estrella')) {
                    const index = parseInt(div.getAttribute('data-index'));
                    const valor = parseInt(e.target.getAttribute('data-valor'));
                    this.peliculas[index].valoracion = valor;
                    this.mostrarPeliculas();
                }
            });
        });
    },
    generarEstrellas: function(valoracion) {
        let estrellas = '';
        for (let i = 1; i <= 3; i++) {
            estrellas += `<span class="estrella" data-valor="${i}" style="cursor:pointer;color:${i<=valoracion?'gold':'#ccc'};font-size:1.5em;">&#9733;</span>`;
        }
        return estrellas;

    
},

}

document.getElementById('form-agregar-pelicula').addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const anioEstreno = parseInt(document.getElementById('anioEstreno').value);
    const genero = document.getElementById('genero').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();
    let caratula = document.getElementById('caratula').value.trim();
    if (!caratula) {
        caratula = "https://via.placeholder.com/200x300?text=Sin+imagen";
    }
    filmoteca.agregarPelicula(nombre, anioEstreno, genero, descripcion, caratula);

    // Limpia el formulario
    this.reset();
});
filmoteca.mostrarPeliculas ();
/*Prueba del método
filmoteca.agregarPelicula ("Cars", 1990, "dibujos animados", "es una película infantil");

console.log (filmoteca.peliculas)
filmoteca.mostrarPeliculas ();*/

