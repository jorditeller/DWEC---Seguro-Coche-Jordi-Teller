document.addEventListener('DOMContentLoaded', () => {
    addYears();
});

const tipo = document.querySelector('#gama');
const year = document.querySelector('#year');
const formulario = document.querySelector('#cotizar-seguro');
const botonCalcular = formulario.querySelector('button[type="submit"]');

function addYears() {
    const actualYear = new Date().getFullYear();
    for (let i = actualYear; i >= actualYear - 20; i--) {
        const opcion = document.createElement('option');
        opcion.value = i;
        opcion.textContent = i;
        year.appendChild(opcion);
    }
}

function mostrarError(mensaje) {
    const errorExistente = document.querySelector('.error');
    if (errorExistente) return false;

    const nuevoElemento = document.createElement("div");
    nuevoElemento.textContent = mensaje;
    nuevoElemento.classList.add('error', 'mt-10');

    formulario.insertAdjacentElement('afterend', nuevoElemento);

    setTimeout(() => {
        nuevoElemento.remove();
    }, 3000);
}

function comprobacionGeneral() {
    if (tipo.value === "" || year.value === "") {
        mostrarError("Todos los campos son OBLIGATORIOS");
        return false;
    }
    return true;
}

botonCalcular.addEventListener('click', (e) => {
    e.preventDefault();

    if (!comprobacionGeneral()) return true;

    const gamaTexto = tipo.options[tipo.selectedIndex].text.toLowerCase().trim().split(" ")[1];
    const año = parseInt(year.value);
    const cobertura = document.querySelector('input[name="tipo"]:checked').value;

    const poliza = new Poliza(gamaTexto, año, cobertura);
    poliza.calcularSeguro();
    mostrarPopUp(poliza);
});


function mostrarPopUp(poliza) {
    const modalTitulo = document.querySelector('#staticBackdropLabel');
    const modalBody = document.querySelector('.modal-body');
    const modalFooter = document.querySelector('.modal-footer');

    modalTitulo.textContent = "RESUMEN DE PÓLIZA";
    modalTitulo.classList.add('header', 'col');

    modalBody.innerHTML = `
        <p class="font-bold">Gama del vehículo: ${poliza.gama}</p>
        <p class="font-bold">Año de fabricación: ${poliza.año}</p>
        <p class="font-bold">Tipo de cobertura: ${poliza.cobertura}</p>
        <p class="font-bold">Importe final: ${poliza.importeFinal} €</p>
    `;

    modalFooter.innerHTML = `
        <button type="button" class="btn btn-primary btn-raised col" id="cerrarModal">Cerrar</button>
    `;

    const modalBootstrap = new bootstrap.Modal(document.getElementById('modal'), {
        keyboard: false
    });
    modalBootstrap.show();

    document.getElementById('cerrarModal').addEventListener('click', () => {
        modalBootstrap.hide();
    });
}