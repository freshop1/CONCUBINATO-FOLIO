const FOLIOS_VALIDOS = {
  "FOL-001": {
    folio: "FOL-001",
    nombreConcubinos: "JUAN PÉREZ LÓPEZ Y MARÍA LÓPEZ RAMÍREZ",
    direccionConcubinos: "AV. REFORMA #120, CENTRO, HUEHUETOCA, MÉX.",
    tiempoConvivencia: "4 AÑOS",
    numeroHijos: "1",
    estadoEmision: "ESTADO DE MÉXICO",
    estatus: "ENTREGADO",
    fechaRegistro: "11/12/2026",
    servicio: "CONSULTA REGULAR",
    oficina: "CENTRO DE ATENCIÓN NORTE"
  },
  "31020020000202201015": {
    folio: "31020020000202201015",
    nombreConcubinos: "EZEQUIEL PÉREZ VÁZQUEZ Y SOFÍA MÉNDEZ CRUZ",
    direccionConcubinos: "CALLE CENTRAL SUR #45, TUXTLA CHICO, CHIS.",
    tiempoConvivencia: "7 AÑOS",
    numeroHijos: "2",
    estadoEmision: "CHIAPAS",
    estatus: "VERIFICADO",
    fechaRegistro: "19/03/2005",
    servicio: "CONSTANCIA DE SERVICIO",
    oficina: "TUXTLA CHICO, CHIAPAS"
  },
  "1234567890": {
    folio: "1234567890",
    nombreConcubinos: "FABIAN PEREZ RICO Y ANA LAURA SOLÍS VERA",
    direccionConcubinos: "C. GLOBO #18, TLALNEPANTLA, ESTADO DE MÉXICO",
    tiempoConvivencia: "5 AÑOS",
    numeroHijos: "0",
    estadoEmision: "ESTADO DE MÉXICO",
    estatus: "CONSTANCIA VALIDADA"
  },
  "12345678901234567890": {
    folio: "12345678901234567890",
    nombreConcubinos: "XIMENA VIANEY GARCIA HERNANDEZ Y CARLOS ALBERTO RUIZ DÍAZ",
    direccionConcubinos: "INSURGENTES SUR #890, BENITO JUÁREZ, CDMX",
    tiempoConvivencia: "3 AÑOS Y 6 MESES",
    numeroHijos: "1",
    estadoEmision: "CIUDAD DE MÉXICO",
    estatus: "CONSTANCIA VALIDADA"
   },
  "160920012212198820072021": {
    folio: "160920012212198820072021",
    nombreConcubinos: "XIMENA VIANEY GARCIA HERNANDEZ Y FABIAN PEREZ RICO",
    direccionConcubinos: "INSURGENTES SUR #890, BENITO JUÁREZ, CDMX",
    tiempoConvivencia: "9 AÑOS",
    numeroHijos: "1",
    estadoEmision: "ESTADO DE MÉXICO",
    estatus: "CONSTANCIA VALIDADA"
    },
   "63827390102137617257": {
    folio: "63827390102137617257",
    nombreConcubinos: "ADOLFO RODRÍGUEZ JIMÉNEZ Y JENIFER GUADALUPE SERRANO SALCEDO",
    direccionConcubinos: "LIVERPOOL 313-5 INT-C",
    tiempoConvivencia: "X AÑOS",
    numeroHijos: "0",
    estadoEmision: "JALISCO",
    estatus: "CONSTANCIA VALIDADA"
    },
   "96543678567123458754": {
    folio: "96543678567123458754",
    nombreConcubinos: "JULIAN HERNÁNDEZ HEREDIA Y VALERIANA PRADO GUTIÉRREZ",
    direccionConcubinos: "ANA MARIA GALLAGA 4926 A , COLONIA NUEVA SANTA MARIA,TLAQUEPAQUE JALISCO",
    tiempoConvivencia: "15 AÑOS",
    numeroHijos: "1",
    estadoEmision: "JALISCO",
    estatus: "CONSTANCIA VALIDADA"
    },
   "4575864157854332455": {
    folio: "4575864157854332455",
    nombreConcubinos: "CARLOS DANIEL BUSQUET PALMA Y KENIA DE LA CRUZ DEL VALLE",
    direccionConcubinos: "TOCOAL MZ 44 LT 2 ED C  FRACC .BICENTENARIO",
    tiempoConvivencia: "12 AÑOS",
    numeroHijos: "3",
    estadoEmision: "TABASCO",
    estatus: "CONSTANCIA VALIDADA"
    },
   "72935564783990046789": {
    folio: "72935564783990046789",
    nombreConcubinos: "FRANCISCO JAVIER RAMÍREZ JACINTO Y KIMBERLY ESPINOZA RESENDIZ",
    direccionConcubinos: "AVENIDA TORTILLERÍA MIRAFLORES, CALLE PUESTA DEL SOL SN COLONIA PEDREGOSO C.P 39407",
    tiempoConvivencia: "3 AÑOS",
    numeroHijos: "1",
    estadoEmision: "GUERRERO",
    estatus: "CONSTANCIA VALIDADA"
    },
   "24587654095432678934": {
    folio: "24587654095432678934",
    nombreConcubinos: "RICARDO PIEDRA LÓPEZ Y ELOISA GARDUÑO ACEVEDO",
    direccionConcubinos: "MARTÍN CHIMALTECALT NO.54 COL , SANTA MARÍA OCOYOACAC C.P 52740 ESTADO DE MÉXICO",
    tiempoConvivencia: "10 AÑOS",
    numeroHijos: "0",
    estadoEmision: "ESTADO DE MÉXICO",
    estatus: "CONSTANCIA VALIDADA"
    },
   "22345324518987675678": {
    folio: "22345324518987675678",
    nombreConcubinos: "YAEL ADRIÁN OLIVA BUREOS  Y ELISANDRA SARAHÍ FLORES CHAPAR",
    direccionConcubinos: "PUERTO YAVAROS 151 EDIFICIO D DEPTO 302 COL EL OLIVO DELEGACIÓN GUSTAVO A MADERO",
    tiempoConvivencia: "6 AÑOS",
    numeroHijos: "0",
    estadoEmision: "ESTADO DE MÉXICO",
    estatus: "CONSTANCIA VALIDADA"
    },
};

const folioInput = document.getElementById("folioInput");
const buscarBtn = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");
const modal = document.getElementById("modalDetalle");
const modalDatos = document.getElementById("modalDatos");
const cerrarModalBtn = document.getElementById("cerrarModalBtn");

function renderCampo(etiqueta, valor) {
  if (valor === undefined || valor === null || valor === "") {
    return "";
  }
  return `
    <div class="modal-row">
      <dt>${etiqueta}</dt>
      <dd>${valor}</dd>
    </div>
  `;
}

function abrirModal(registro) {
  modalDatos.innerHTML = [
    renderCampo("Número de Folio", registro.folio),
    renderCampo("Nombre completo de los concubinos", registro.nombreConcubinos),
    renderCampo("Dirección de los concubinos", registro.direccionConcubinos),
    renderCampo("Tiempo de convivencia", registro.tiempoConvivencia),
    renderCampo("Número de hijos", registro.numeroHijos),
    renderCampo("Estado de emisión", registro.estadoEmision),
    renderCampo("Estado actual", registro.estatus),
    renderCampo("Fecha de registro", registro.fechaRegistro),
    renderCampo("Tipo de servicio", registro.servicio),
    renderCampo("Oficina / Sede", registro.oficina)
  ].join("");

  modal.hidden = false;
}

function cerrarModal() {
  modal.hidden = true;
}

function consultarFolio() {
  const folio = folioInput.value.trim().toUpperCase();
  resultado.textContent = "";

  if (!folio) {
    resultado.textContent = "Por favor, escribe un folio antes de buscar.";
    return;
  }

  const registro = FOLIOS_VALIDOS[folio];

  if (registro) {
    abrirModal(registro);
  } else {
    resultado.textContent = `No se encontró información para el folio "${folio}".`;
  }
}

buscarBtn.addEventListener("click", consultarFolio);
folioInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    consultarFolio();
  }
});
cerrarModalBtn.addEventListener("click", cerrarModal);
