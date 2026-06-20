console.log("El archivo JS se asoció correctamente al HTML");

obtenerPersonajes();

function obtenerPersonajes() {
  
  fetch("https://rickandmortyapi.com/api/character")
    .then((respuesta) => respuesta.json())
    .then((informacion) => {
      console.log(informacion); 

      const contenedor = document.getElementById("contenedorPersonajes");
      contenedor.innerHTML = "";

      
      informacion.results.forEach((personaje) => {
        
        contenedor.innerHTML += `
            <div class="col-md-3 col-sm-6 mb-4">
                <div class="card h-100">
                    <div class="card-header fw-bold">
                        ${personaje.name}
                    </div>
                    <img src="${personaje.image}" class="card-img-top" alt="${personaje.name}">
                    <div class="card-body">
                        <p>Especie: <span>${personaje.species}</span></p>
                        <p>Estado: <span>${personaje.status}</span></p>
                        <p>Género: <span>${personaje.gender}</span></p>
                    </div>
                </div>
            </div>`;
      });
    })
    .catch((error) => console.log("Hubo un error: ", error));
}