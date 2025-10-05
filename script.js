// Objeto pedido
const pedido = {
  menus: [], // Array para almacenar múltiples menús
  pago: "",
  nombre: "",
  direccion: "",
  telefono: "",
  cantidadMenus: 1
};

// Variables globales
let cantidadMenusTotal = 1;
let menuActual = 1;
let pedidoActual = {
  menu: "",
  detalleMenu: "",
  cremas: [],
  opciones: [],
  mollejitaOtro: "",
  acompanamientos: [],
  bebida: "",
  frio: ""
};

// Variable para controlar si estamos editando un menú específico
let editandoMenuIndex = null;

/* Helper para mostrar/ocultar steps */
function showStep(id) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

/* Paso 0: Cantidad de menús */
document.getElementById('btn-step0-next').addEventListener('click', () => {
  const cantidadInput = document.getElementById('cantidad-menus');
  cantidadMenusTotal = parseInt(cantidadInput.value) || 1;
  
  if (cantidadMenusTotal < 1) {
    alert('La cantidad debe ser al menos 1');
    return;
  }
  
  pedido.cantidadMenus = cantidadMenusTotal;
  menuActual = 1;
  pedido.menus = [];
  editandoMenuIndex = null;
  
  // Limpiar pedido actual
  pedidoActual = {
    menu: "",
    detalleMenu: "",
    cremas: [],
    opciones: [],
    mollejitaOtro: "",
    acompanamientos: [],
    bebida: "",
    frio: ""
  };
  
  // Actualizar título para mostrar qué menú está completando
  document.querySelector('#step1 h2').textContent = `Elige tu menú (Menú ${menuActual} de ${cantidadMenusTotal})`;
  
  showStep('step1');
});

/* Construir opciones dinámicas para step2 */
function buildStep2Options(menu) {
  const container = document.getElementById('options-container');
  container.innerHTML = ''; // limpio

  // Actualizar título para mostrar qué menú está completando
  if (editandoMenuIndex !== null) {
    document.getElementById('step2-title').innerText = `Editando Menú ${editandoMenuIndex + 1} - Opciones`;
  } else {
    document.getElementById('step2-title').innerText = `Opciones - Menú ${menuActual} de ${cantidadMenusTotal}`;
  }

  if (menu === 'Broaster') {
    container.innerHTML = `
      <label><input type="radio" name="detalleMenu" value="Pecho"> <img src="images/broaster_pecho.jpg" alt="Pecho"><p>Pecho</p></label>
      <label><input type="radio" name="detalleMenu" value="Pierna"> <img src="images/broaster_pierna.jpg" alt="Pierna"><p>Pierna</p></label>
      <label><input type="radio" name="detalleMenu" value="Alita"> <img src="images/broaster_alita.jpg" alt="Alita"><p>Alita</p></label>
      <label><input type="radio" name="detalleMenu" value="Encuentro"> <img src="images/broaster_encuentro.jpg" alt="Encuentro"><p>Encuentro</p></label>
    `;
    
    // Si estamos editando, seleccionar la opción anterior
    if (editandoMenuIndex !== null && pedidoActual.detalleMenu) {
      setTimeout(() => {
        const radio = document.querySelector(`input[name="detalleMenu"][value="${pedidoActual.detalleMenu}"]`);
        if (radio) radio.checked = true;
      }, 0);
    }
  } else if (menu === 'Hamburguesa') {
    container.innerHTML = `
      <label><input type="radio" name="detalleMenu" value="Clásica"> <img src="images/hamburguesa_clasica.jpg" alt="Clásica"><p>Clásica</p></label>
      <label><input type="radio" name="detalleMenu" value="Royal"> <img src="images/hamburguesa_royal.jpg" alt="Royal"><p>Royal</p></label>
    `;
    
    // Si estamos editando, seleccionar la opción anterior
    if (editandoMenuIndex !== null && pedidoActual.detalleMenu) {
      setTimeout(() => {
        const radio = document.querySelector(`input[name="detalleMenu"][value="${pedidoActual.detalleMenu}"]`);
        if (radio) radio.checked = true;
      }, 0);
    }
  } else if (menu === 'Salchipapa') {
    container.innerHTML = `
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
      <label><input type="checkbox" name="cremas" value="Ketchup"> <img src="images/crema_ketchup.jpg" alt="Ketchup"><p>Ketchup</p></label>
      <label><input type="checkbox" name="cremas" value="Mostaza"> <img src="images/crema_mostaza.jpg" alt="Mostaza"><p>Mostaza</p></label>
      <label><input type="checkbox" name="cremas" value="Tártara"> <img src="images/crema_tartara.jpg" alt="Tártara"><p>Tártara</p></label>
      <label><input type="checkbox" name="cremas" value="Golf"> <img src="images/crema_golf.jpg" alt="Golf"><p>Golf</p></label>
      <label><input type="checkbox" name="cremas" value="Aceituna"> <img src="images/crema_aceituna.jpg" alt="Aceituna"><p>Aceituna</p></label>
      <div style="width:100%; margin:10px 0;"><strong>Acompañamientos:</strong></div>
      <label><input type="checkbox" name="acompanamiento" value="Arroz"> <img src="images/acompanamiento_arroz.jpg" alt="Arroz"><p>Arroz</p></label>
      <label><input type="checkbox" name="acompanamiento" value="Ensalada"> <img src="images/acompanamiento_ensalada.jpg" alt="Ensalada"><p>Ensalada</p></label>
    `;
    
    // Si estamos editando, seleccionar las opciones anteriores
    if (editandoMenuIndex !== null) {
      setTimeout(() => {
        pedidoActual.cremas.forEach(crema => {
          const checkbox = document.querySelector(`input[name="cremas"][value="${crema}"]`);
          if (checkbox) checkbox.checked = true;
        });
        pedidoActual.acompanamientos.forEach(acomp => {
          const checkbox = document.querySelector(`input[name="acompanamiento"][value="${acomp}"]`);
          if (checkbox) checkbox.checked = true;
        });
      }, 0);
    }
  } else if (menu === 'Mollejita') {
    container.innerHTML = `
      <label><input type="checkbox" id="mollejita-otros-cb" name="cremas" value="Otros"> <img src="images/crema_otros.jpg" alt="Otros"><p>Otros</p></label>
      <input type="text" id="mollejita-otro" placeholder="Escribe otra crema (opcional)" class="hidden">
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
      <div style="width:100%; margin:10px 0;"><strong>Acompañamientos:</strong></div>
      <label><input type="checkbox" name="acompanamiento" value="Arroz"> <img src="images/acompanamiento_arroz.jpg" alt="Arroz"><p>Arroz</p></label>
      <label><input type="checkbox" name="acompanamiento" value="Ensalada"> <img src="images/acompanamiento_ensalada.jpg" alt="Ensalada"><p>Ensalada</p></label>
    `;

    // Si estamos editando, seleccionar las opciones anteriores
    if (editandoMenuIndex !== null) {
      setTimeout(() => {
        pedidoActual.cremas.forEach(crema => {
          const checkbox = document.querySelector(`input[name="cremas"][value="${crema}"]`);
          if (checkbox) checkbox.checked = true;
        });
        pedidoActual.acompanamientos.forEach(acomp => {
          const checkbox = document.querySelector(`input[name="acompanamiento"][value="${acomp}"]`);
          if (checkbox) checkbox.checked = true;
        });
        
        // Configurar campo "Otros" si existe
        if (pedidoActual.mollejitaOtro) {
          const cb = document.getElementById('mollejita-otros-cb');
          const input = document.getElementById('mollejita-otro');
          if (cb && input) {
            cb.checked = true;
            input.value = pedidoActual.mollejitaOtro;
            input.classList.remove('hidden');
          }
        }
      }, 0);
    }

    // agregar listener para mostrar campo texto cuando marquen 'Otros'
    setTimeout(() => {
      const cb = document.getElementById('mollejita-otros-cb');
      const input = document.getElementById('mollejita-otro');
      if (cb && input) {
        cb.addEventListener('change', () => {
          if (cb.checked) input.classList.remove('hidden');
          else input.classList.add('hidden');
        });
      }
    }, 0);
  } else if (menu === 'Pollo a la Plancha') {
    container.innerHTML = `
      <p>No hay cremas disponibles para este plato.</p>
      <div style="width:100%; margin:10px 0;"><strong>Acompañamientos:</strong></div>
      <label><input type="checkbox" name="acompanamiento" value="Ensalada"> <img src="images/acompanamiento_ensalada.jpg" alt="Ensalada"><p>Ensalada</p></label>
    `;
    
    // Si estamos editando, seleccionar las opciones anteriores
    if (editandoMenuIndex !== null) {
      setTimeout(() => {
        pedidoActual.acompanamientos.forEach(acomp => {
          const checkbox = document.querySelector(`input[name="acompanamiento"][value="${acomp}"]`);
          if (checkbox) checkbox.checked = true;
        });
      }, 0);
    }
  } else if (menu === 'Caldo de Gallina') {
    container.innerHTML = `
      <label><input type="checkbox" name="opciones" value="Cebolla China"> <img src="images/caldo_cebollachina.jpg" alt="Cebolla China"><p>Cebolla China</p></label>
      <label><input type="checkbox" name="opciones" value="Canchita"> <img src="images/caldo_canchita.jpg" alt="Canchita"><p>Canchita</p></label>
    `;
    
    // Si estamos editando, seleccionar las opciones anteriores
    if (editandoMenuIndex !== null) {
      setTimeout(() => {
        pedidoActual.opciones.forEach(opcion => {
          const checkbox = document.querySelector(`input[name="opciones"][value="${opcion}"]`);
          if (checkbox) checkbox.checked = true;
        });
      }, 0);
    }
  } else {
    container.innerHTML = 'Sin opciones adicionales';
  }
}

/* Construir cremas en step2-cremas según el menu/detalle */
function buildStep2Cremas(menu) {
  const container = document.getElementById('cremas-container');
  container.innerHTML = '';

  // Actualizar título para mostrar qué menú está completando
  if (editandoMenuIndex !== null) {
    document.querySelector('#step2-cremas h2').textContent = `Editando Menú ${editandoMenuIndex + 1} - Cremas y Acompañamientos`;
  } else {
    document.querySelector('#step2-cremas h2').textContent = `Elige tus cremas / acomp. - Menú ${menuActual} de ${cantidadMenusTotal}`;
  }

  if (menu === 'Broaster') {
    container.innerHTML = `
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
      <label><input type="checkbox" name="cremas" value="Ketchup"> <img src="images/crema_ketchup.jpg" alt="Ketchup"><p>Ketchup</p></label>
      <label><input type="checkbox" name="cremas" value="Mostaza"> <img src="images/crema_mostaza.jpg" alt="Mostaza"><p>Mostaza</p></label>
      <label><input type="checkbox" name="cremas" value="Tártara"> <img src="images/crema_tartara.jpg" alt="Tártara"><p>Tártara</p></label>
      <label><input type="checkbox" name="cremas" value="Golf"> <img src="images/crema_golf.jpg" alt="Golf"><p>Golf</p></label>
      <label><input type="checkbox" name="cremas" value="Aceituna"> <img src="images/crema_aceituna.jpg" alt="Aceituna"><p>Aceituna</p></label>
      <div style="width:100%; margin:10px 0;"><strong>Acompañamientos:</strong></div>
      <label><input type="checkbox" name="acompanamiento" value="Arroz"> <img src="images/acompanamiento_arroz.jpg" alt="Arroz"><p>Arroz</p></label>
      <label><input type="checkbox" name="acompanamiento" value="Ensalada"> <img src="images/acompanamiento_ensalada.jpg" alt="Ensalada"><p>Ensalada</p></label>
    `;
  } else if (menu === 'Hamburguesa') {
    container.innerHTML = `
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
      <label><input type="checkbox" name="cremas" value="Ketchup"> <img src="images/crema_ketchup.jpg" alt="Ketchup"><p>Ketchup</p></label>
      <label><input type="checkbox" name="cremas" value="Mostaza"> <img src="images/crema_mostaza.jpg" alt="Mostaza"><p>Mostaza</p></label>
      <label><input type="checkbox" name="cremas" value="Tártara"> <img src="images/crema_tartara.jpg" alt="Tártara"><p>Tártara</p></label>
      <label><input type="checkbox" name="cremas" value="Golf"> <img src="images/crema_golf.jpg" alt="Golf"><p>Golf</p></label>
      <label><input type="checkbox" name="cremas" value="Aceituna"> <img src="images/crema_aceituna.jpg" alt="Aceituna"><p>Aceituna</p></label>
      <div style="width:100%; margin:10px 0;"><strong>Acompañamientos:</strong></div>
      <label><input type="checkbox" name="acompanamiento" value="Ensalada"> <img src="images/acompanamiento_ensalada.jpg" alt="Ensalada"><p>Ensalada</p></label>
    `;
  } else if (menu === 'Mollejita') {
    container.innerHTML = `
      <label><input type="checkbox" id="mollejita-otros-cb-2" name="cremas" value="Otros"> <p>Otros</p></label>
      <input type="text" id="mollejita-otro" placeholder="Escribe otra crema (opcional)" class="hidden">
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
    `;
  } else {
    // Para Salchipapa y otros
    container.innerHTML = `
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
      <label><input type="checkbox" name="cremas" value="Ketchup"> <img src="images/crema_ketchup.jpg" alt="Ketchup"><p>Ketchup</p></label>
      <label><input type="checkbox" name="cremas" value="Mostaza"> <img src="images/crema_mostaza.jpg" alt="Mostaza"><p>Mostaza</p></label>
      <label><input type="checkbox" name="cremas" value="Tártara"> <img src="images/crema_tartara.jpg" alt="Tártara"><p>Tártara</p></label>
      <label><input type="checkbox" name="cremas" value="Golf"> <img src="images/crema_golf.jpg" alt="Golf"><p>Golf</p></label>
      <label><input type="checkbox" name="cremas" value="Aceituna"> <img src="images/crema_aceituna.jpg" alt="Aceituna"><p>Aceituna</p></label>
    `;
  }
  
  // Si estamos editando, seleccionar las opciones anteriores en cremas
  if (editandoMenuIndex !== null) {
    setTimeout(() => {
      pedidoActual.cremas.forEach(crema => {
        const checkbox = document.querySelector(`input[name="cremas"][value="${crema}"]`);
        if (checkbox) checkbox.checked = true;
      });
      
      // Para Broaster y Hamburguesa, también seleccionar acompañamientos
      if (menu === 'Broaster' || menu === 'Hamburguesa') {
        pedidoActual.acompanamientos.forEach(acomp => {
          const checkbox = document.querySelector(`input[name="acompanamiento"][value="${acomp}"]`);
          if (checkbox) checkbox.checked = true;
        });
      }
      
      // Configurar campo "Otros" para Mollejita si existe
      if (menu === 'Mollejita' && pedidoActual.mollejitaOtro) {
        const cb = document.getElementById('mollejita-otros-cb-2');
        const input = document.getElementById('mollejita-otro');
        if (cb && input) {
          cb.checked = true;
          input.value = pedidoActual.mollejitaOtro;
          input.classList.remove('hidden');
        }
      }
    }, 0);
  }
}

/* Función para mostrar bebidas */
function showBebidasStep() {
  // Actualizar título para mostrar qué menú está completando
  if (editandoMenuIndex !== null) {
    document.querySelector('#step3 h2').textContent = `Editando Menú ${editandoMenuIndex + 1} - Bebida`;
  } else {
    document.querySelector('#step3 h2').textContent = `Elige tu bebida (opcional) - Menú ${menuActual} de ${cantidadMenusTotal}`;
  }
  
  // Limpiar selecciones anteriores de bebidas
  document.querySelectorAll('input[name="bebida"]').forEach(input => input.checked = false);
  document.querySelectorAll('input[name="frio"]').forEach(input => input.checked = false);
  document.getElementById('frio-opcion').classList.add('hidden');
  
  // Si estamos editando, seleccionar la bebida anterior
  if (editandoMenuIndex !== null && pedidoActual.bebida) {
    setTimeout(() => {
      const radioBebida = document.querySelector(`input[name="bebida"][value="${pedidoActual.bebida}"]`);
      const radioFrio = document.querySelector(`input[name="frio"][value="${pedidoActual.frio}"]`);
      
      if (radioBebida) {
        radioBebida.checked = true;
        document.getElementById('frio-opcion').classList.remove('hidden');
      }
      if (radioFrio) {
        radioFrio.checked = true;
      }
    }, 0);
  }
  
  showStep('step3');
}

/* Función para mostrar resumen */
function showResumenStep() {
  const container = document.getElementById('resumen-container');
  container.innerHTML = '';
  
  document.querySelector('#step-resumen h2').textContent = `Resumen de tu pedido (${cantidadMenusTotal} menús)`;
  
  pedido.menus.forEach((menu, index) => {
    const menuDiv = document.createElement('div');
    menuDiv.className = 'resumen-menu';
    menuDiv.innerHTML = `
      <div class="resumen-menu-header">
        <h3>Menú ${index + 1}</h3>
        <button class="btn-editar" data-menu-index="${index}">✏️ Editar</button>
        <button class="btn-eliminar" data-menu-index="${index}">🗑️ Eliminar</button>
      </div>
      <div class="resumen-details">
        <p><strong>Plato:</strong> ${menu.menu}${menu.detalleMenu ? ' - ' + menu.detalleMenu : ''}</p>
        ${menu.cremas.length > 0 ? `<p><strong>Cremas:</strong> ${menu.cremas.join(', ')}${menu.mollejitaOtro ? ' - ' + menu.mollejitaOtro : ''}</p>` : ''}
        ${menu.opciones.length > 0 ? `<p><strong>Acompañamientos (Caldo):</strong> ${menu.opciones.join(', ')}</p>` : ''}
        ${menu.acompanamientos.length > 0 ? `<p><strong>Acompañamientos:</strong> ${menu.acompanamientos.join(', ')}</p>` : ''}
        ${menu.bebida ? `<p><strong>Bebida:</strong> ${menu.bebida}${menu.frio ? ' - ' + menu.frio : ''}</p>` : ''}
      </div>
    `;
    container.appendChild(menuDiv);
  });
  
  // Agregar botón para añadir más menús si es necesario
  if (pedido.menus.length < cantidadMenusTotal) {
    const addMenuDiv = document.createElement('div');
    addMenuDiv.className = 'resumen-add-menu';
    addMenuDiv.innerHTML = `
      <button id="btn-agregar-menu" class="btn-agregar">➕ Agregar Menú ${pedido.menus.length + 1}</button>
    `;
    container.appendChild(addMenuDiv);
  }
  
  showStep('step-resumen');
}

/* Función para guardar el menú actual y preparar el siguiente */
function guardarMenuActualYContinuar() {
  // Si estamos editando un menú específico, reemplazarlo
  if (editandoMenuIndex !== null) {
    pedido.menus[editandoMenuIndex] = JSON.parse(JSON.stringify(pedidoActual));
    editandoMenuIndex = null;
  } else {
    // Si no, agregar nuevo menú
    pedido.menus.push(JSON.parse(JSON.stringify(pedidoActual)));
  }
  
  // Limpiar el pedido actual completamente
  pedidoActual = {
    menu: "",
    detalleMenu: "",
    cremas: [],
    opciones: [],
    mollejitaOtro: "",
    acompanamientos: [],
    bebida: "",
    frio: ""
  };
  
  // Si no estamos editando, incrementar el contador de menú actual
  if (editandoMenuIndex === null) {
    menuActual++;
  }
  
  // Si hay más menús por completar, volver al paso 1
  if (menuActual <= cantidadMenusTotal && editandoMenuIndex === null) {
    document.querySelector('#step1 h2').textContent = `Elige tu menú (Menú ${menuActual} de ${cantidadMenusTotal})`;
    document.querySelectorAll('input[name="menu"]').forEach(input => input.checked = false);
    showStep('step1');
  } else {
    // Si ya completó todos los menús o terminó de editar, ir al resumen
    showResumenStep();
  }
}

/* Siguiente en Step1 (menu principal) */
document.getElementById('btn-step1-next').addEventListener('click', () => {
  const selected = document.querySelector('input[name="menu"]:checked');
  if (!selected) {
    alert('Por favor selecciona un menú antes de continuar.');
    return;
  }
  
  const menuAnterior = pedidoActual.menu;
  const nuevoMenu = selected.value;
  
  // SIEMPRE actualizar el menú seleccionado
  pedidoActual.menu = nuevoMenu;
  
  // Si cambiamos de tipo de menú, limpiar TODOS los detalles
  if (editandoMenuIndex === null || menuAnterior !== nuevoMenu) {
    pedidoActual.detalleMenu = "";
    pedidoActual.cremas = [];
    pedidoActual.opciones = [];
    pedidoActual.mollejitaOtro = "";
    pedidoActual.acompanamientos = [];
    pedidoActual.bebida = "";
    pedidoActual.frio = "";
  }

  buildStep2Options(pedidoActual.menu);
  showStep('step2');
});

/* Step2 botones */
document.getElementById('btn-step2-prev').addEventListener('click', () => {
  showStep('step1');
});

document.getElementById('btn-step2-next').addEventListener('click', () => {
  // Si menu tiene detalle (Broaster/Hamburguesa) debemos seleccionar detalle y luego ir a cremas
  if (pedidoActual.menu === 'Broaster' || pedidoActual.menu === 'Hamburguesa') {
    const detalle = document.querySelector('input[name="detalleMenu"]:checked');
    if (!detalle) {
      alert(`Por favor selecciona una opción de ${pedidoActual.menu}.`);
      return;
    }
    pedidoActual.detalleMenu = detalle.value;
    
    // Construimos cremas según el menú y mostramos el paso de cremas
    buildStep2Cremas(pedidoActual.menu);
    showStep('step2-cremas');
    return;
  }

  // Si menu es Salchipapa o Mollejita -> en options-container pusimos checkboxes name="cremas"
  if (pedidoActual.menu === 'Salchipapa' || pedidoActual.menu === 'Mollejita') {
    const cremasSeleccionadas = Array.from(document.querySelectorAll('#options-container input[name="cremas"]:checked')).map(i => i.value);
    pedidoActual.cremas = cremasSeleccionadas;

    // Recolectar acompañamientos
    const acompanamientos = Array.from(document.querySelectorAll('#options-container input[name="acompanamiento"]:checked')).map(i => i.value);
    pedidoActual.acompanamientos = acompanamientos;

    // si mollejita, recuperar el texto del campo (opcional)
    const mollejitaTexto = document.getElementById('mollejita-otro')?.value.trim() || "";
    pedidoActual.mollejitaOtro = mollejitaTexto;

    // Ir a bebidas para este menú
    showBebidasStep();
    return;
  }

  // Si menu es Pollo a la Plancha -> no hay cremas pero sí acompañamientos
  if (pedidoActual.menu === 'Pollo a la Plancha') {
    pedidoActual.cremas = [];
    // Recolectar acompañamientos
    const acompanamientos = Array.from(document.querySelectorAll('#options-container input[name="acompanamiento"]:checked')).map(i => i.value);
    pedidoActual.acompanamientos = acompanamientos;
    
    // Ir a bebidas para este menú
    showBebidasStep();
    return;
  }

  // Si menu es Caldo de Gallina -> recoger opciones (acomp) y seguir (no cremas)
  if (pedidoActual.menu === 'Caldo de Gallina') {
    const opciones = Array.from(document.querySelectorAll('#options-container input[name="opciones"]:checked')).map(i => i.value);
    pedidoActual.opciones = opciones;
    
    // Ir a bebidas para este menú
    showBebidasStep();
    return;
  }

  // Default - ir a bebidas
  showBebidasStep();
});

/* Cremas: prev y next */
document.getElementById('btn-cremas-prev').addEventListener('click', () => {
  // volver al step2 para cambiar detalle
  showStep('step2');
});

document.getElementById('btn-cremas-next').addEventListener('click', () => {
  // recoger cremas seleccionadas desde el contenedor de cremas
  const cremasSeleccionadas = Array.from(document.querySelectorAll('#cremas-container input[name="cremas"]:checked')).map(i => i.value);
  pedidoActual.cremas = cremasSeleccionadas;

  // Recolectar acompañamientos desde cremas container
  const acompanamientos = Array.from(document.querySelectorAll('#cremas-container input[name="acompanamiento"]:checked')).map(i => i.value);
  pedidoActual.acompanamientos = acompanamientos;

  // si en cremas hay "Otros" y existe el input 'mollejita-otro', tomar su valor (opcional)
  const mollejitaTexto = document.getElementById('mollejita-otro')?.value.trim() || "";
  if (pedidoActual.menu === 'Mollejita') pedidoActual.mollejitaOtro = mollejitaTexto;

  // Ir a bebidas para este menú
  showBebidasStep();
});

/* Step3: bebida */
document.getElementById('btn-step3-prev').addEventListener('click', () => {
  // Volver al paso anterior según el menú
  if (pedidoActual.menu === 'Broaster' || pedidoActual.menu === 'Hamburguesa') {
    showStep('step2-cremas');
  } else {
    showStep('step2');
  }
});

document.getElementById('btn-step3-next').addEventListener('click', () => {
  const bebida = document.querySelector('input[name="bebida"]:checked');
  const frio = document.querySelector('input[name="frio"]:checked');

  if (bebida) {
    pedidoActual.bebida = bebida.value;
    // si eligió bebida, frio es obligatorio
    if (!frio) {
      alert('Por favor selecciona si deseas la bebida Helada o Sin Helar.');
      return;
    }
    pedidoActual.frio = frio.value;
  } else {
    // no eligió bebida
    pedidoActual.bebida = "";
    pedidoActual.frio = "";
  }

  // Guardar menú actual y continuar con siguiente menú o ir a resumen
  guardarMenuActualYContinuar();
});

/* Resumen: botones */
document.getElementById('btn-resumen-prev').addEventListener('click', () => {
  // Volver al último menú para modificar
  if (pedido.menus.length > 0) {
    menuActual = pedido.menus.length;
    pedidoActual = JSON.parse(JSON.stringify(pedido.menus[menuActual - 1]));
    editandoMenuIndex = menuActual - 1;
    showBebidasStep();
  }
});

document.getElementById('btn-resumen-next').addEventListener('click', () => {
  showStep('step4');
});

/* Step4 prev y next */
document.getElementById('btn-step4-prev').addEventListener('click', () => {
  showStep('step-resumen');
});

document.getElementById('btn-step4-next').addEventListener('click', () => {
  const nombreVal = document.getElementById('nombre').value.trim();
  const direccionVal = document.getElementById('direccion').value.trim();
  const telefonoVal = document.getElementById('telefono').value.trim();

  if (!nombreVal || !direccionVal || !telefonoVal) {
    alert('Por favor completa tus datos (nombre, dirección, teléfono).');
    return;
  }

  pedido.nombre = nombreVal;
  pedido.direccion = direccionVal;
  pedido.telefono = telefonoVal;

  showStep('step5');
});

/* Step5 prev y finalizar */
document.getElementById('btn-step5-prev').addEventListener('click', () => {
  showStep('step4');
});

document.getElementById('btn-finalizar').addEventListener('click', finalizarPedido);

/* Mostrar la sección de "frio" cuando seleccionan bebida */
document.querySelectorAll('input[name="bebida"]').forEach(i => {
  i.addEventListener('change', () => {
    document.getElementById('frio-opcion').classList.remove('hidden');
    // limpiar selección de frio si cambiaron bebida
    const frios = document.querySelectorAll('input[name="frio"]');
    frios.forEach(f => f.checked = false);
  });
});

/* Mostrar/ocultar campo 'otro' en Mollejita si existe (por si alguien llegó directamente a step2-cremas) */
function attachMollejitaOtrosListeners() {
  const cb1 = document.getElementById('mollejita-otros-cb');
  const cb2 = document.getElementById('mollejita-otros-cb-2');
  const input = document.getElementById('mollejita-otro');
  if (cb1 && input) {
    cb1.addEventListener('change', () => {
      if (cb1.checked) input.classList.remove('hidden');
      else input.classList.add('hidden');
    });
  }
  if (cb2 && input) {
    cb2.addEventListener('change', () => {
      if (cb2.checked) input.classList.remove('hidden');
      else input.classList.add('hidden');
    });
  }
}
setTimeout(attachMollejitaOtrosListeners, 0);

/* Mostrar QR solo si se selecciona Yape */
document.querySelectorAll('input[name="pago"]').forEach(pago => {
  pago.addEventListener('change', () => {
    const qr = document.getElementById('qr-container');
    if (pago.value === "Yape" && pago.checked) {
      qr.classList.remove('hidden');
    } else {
      qr.classList.add('hidden');
    }
  });
});

/* Event listeners para editar/eliminar menús en el resumen */
document.addEventListener('click', function(e) {
  // Editar menú
  if (e.target.classList.contains('btn-editar')) {
    const menuIndex = parseInt(e.target.getAttribute('data-menu-index'));
    
    // Configurar para editar solo este menú
    editandoMenuIndex = menuIndex;
    
    // Crear una COPIA del menú a editar (no referencia)
    pedidoActual = JSON.parse(JSON.stringify(pedido.menus[menuIndex]));
    
    // Ir al paso 1 para editar solo este menú
    document.querySelector('#step1 h2').textContent = `Editando Menú ${menuIndex + 1}`;
    showStep('step1');
    
    // Seleccionar automáticamente el menú que estaba editando
    setTimeout(() => {
      const radio = document.querySelector(`input[name="menu"][value="${pedidoActual.menu}"]`);
      if (radio) {
        radio.checked = true;
      } else {
        // Si no encuentra el radio, limpiar selección
        document.querySelectorAll('input[name="menu"]').forEach(input => input.checked = false);
      }
    }, 0);
  }
  
  // Eliminar menú
  if (e.target.classList.contains('btn-eliminar')) {
    const menuIndex = parseInt(e.target.getAttribute('data-menu-index'));
    
    if (confirm('¿Estás seguro de que quieres eliminar este menú?')) {
      pedido.menus.splice(menuIndex, 1);
      cantidadMenusTotal = Math.max(1, cantidadMenusTotal - 1);
      pedido.cantidadMenus = cantidadMenusTotal;
      
      // Si no quedan menús, volver al inicio
      if (pedido.menus.length === 0) {
        menuActual = 1;
        editandoMenuIndex = null;
        pedidoActual = {
          menu: "",
          detalleMenu: "",
          cremas: [],
          opciones: [],
          mollejitaOtro: "",
          acompanamientos: [],
          bebida: "",
          frio: ""
        };
        showStep('step1');
      } else {
        // Mostrar resumen actualizado
        showResumenStep();
      }
    }
  }
  
  // Agregar menú adicional
  if (e.target.id === 'btn-agregar-menu') {
    menuActual = pedido.menus.length + 1;
    cantidadMenusTotal++;
    pedido.cantidadMenus = cantidadMenusTotal;
    editandoMenuIndex = null;
    
    // Limpiar pedidoActual para el nuevo menú
    pedidoActual = {
      menu: "",
      detalleMenu: "",
      cremas: [],
      opciones: [],
      mollejitaOtro: "",
      acompanamientos: [],
      bebida: "",
      frio: ""
    };
    
    document.querySelector('#step1 h2').textContent = `Elige tu menú (Menú ${menuActual} de ${cantidadMenusTotal})`;
    showStep('step1');
  }
});

/* Finalizar y abrir WhatsApp */
function finalizarPedido() {
  // Asegurarnos de tener datos obligatorios
  if (!pedido.nombre || !pedido.direccion || !pedido.telefono) {
    alert('Faltan datos de contacto. Regresa al paso anterior para completarlos.');
    showStep('step4');
    return;
  }

  // pago
  const pagoSel = document.querySelector('input[name="pago"]:checked');
  if (!pagoSel) {
    alert('Por favor selecciona un método de pago.');
    showStep('step5');
    return;
  }
  pedido.pago = pagoSel.value;

  // Construir mensaje para WhatsApp (codificado)
  let mensaje = `📢 *Nuevo Pedido - La Esquina del Sabor*%0A`;
  mensaje += `👤 Nombre: ${encodeURIComponent(pedido.nombre)}%0A`;
  mensaje += `📍 Dirección: ${encodeURIComponent(pedido.direccion)}%0A`;
  mensaje += `📞 Teléfono: ${encodeURIComponent(pedido.telefono)}%0A`;
  mensaje += `🔢 *Cantidad total de menús:* ${cantidadMenusTotal}%0A%0A`;

  // Agregar cada menú individualmente
  pedido.menus.forEach((menu, index) => {
    mensaje += `🍽️ *Menú ${index + 1}:* ${encodeURIComponent(menu.menu)}`;
    if (menu.detalleMenu) mensaje += ` - ${encodeURIComponent(menu.detalleMenu)}`;
    mensaje += `%0A`;

    if (menu.cremas.length > 0) {
      mensaje += `🥫 *Cremas Menú ${index + 1}:*%0A`;
      menu.cremas.forEach(c => {
        // si es "Otros" y hay texto para mollejita, mostrar texto
        if (c === 'Otros' && menu.mollejitaOtro) {
          mensaje += `- ${encodeURIComponent(menu.mollejitaOtro)}%0A`;
        } else {
          mensaje += `- ${encodeURIComponent(c)}%0A`;
        }
      });
    }

    if (menu.opciones.length > 0) {
      mensaje += `🔸 *Acompañamientos (Caldo) Menú ${index + 1}:*%0A`;
      menu.opciones.forEach(o => mensaje += `- ${encodeURIComponent(o)}%0A`);
    }

    if (menu.acompanamientos.length > 0) {
      mensaje += `🥗 *Acompañamientos Menú ${index + 1}:*%0A`;
      menu.acompanamientos.forEach(a => mensaje += `- ${encodeURIComponent(a)}%0A`);
    }

    if (menu.bebida) {
      mensaje += `🥤 *Bebida Menú ${index + 1}:* ${encodeURIComponent(menu.bebida)}`;
      if (menu.frio) mensaje += ` - ${encodeURIComponent(menu.frio)}`;
      mensaje += `%0A`;
    }

    mensaje += `%0A`;
  });

  mensaje += `💳 *Pago por ${encodeURIComponent(pedido.pago)}*%0A`;

  const TELEF_WHATS = '51933642183';
  const url = `https://wa.me/${TELEF_WHATS}?text=${mensaje}`;
  window.open(url, '_blank');
}