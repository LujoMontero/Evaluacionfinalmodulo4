/**
 * Evaluación Final — Módulo 4
 * Programación Avanzada en JavaScript
 *
 * Clase: AdministradorUsuarios
 * Autor: Lujomar Montero
 * API:   https://jsonplaceholder.typicode.com/users
 */

class AdministradorUsuarios {

  constructor() {
    this.usuarios = [];   // almacén interno de la clase
    this._cargarDatos();  // petición XHR al instanciar
  }

  // ─────────────────────────────────────────
  //  PETICIÓN XHR (llamada en el constructor)
  // ─────────────────────────────────────────
  _cargarDatos() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          this.usuarios = JSON.parse(xhr.responseText);
          clog(`✓ XHR completado. ${this.usuarios.length} usuarios cargados y almacenados en la clase.`, 'ok');
          console.log('Datos cargados:', this.usuarios);
          this._actualizarEstado(true);
          this._mostrarBienvenida();
        } else {
          clog(`✗ Error XHR: status ${xhr.status}`, 'err');
          this._actualizarEstado(false);
          this._mostrarErrorConexion(xhr.status);
        }
      }
    };

    xhr.onerror = () => {
      clog('✗ Error de red. Revisa tu conexión.', 'err');
      this._actualizarEstado(false);
    };

    xhr.send();
    clog(`ℹ XMLHttpRequest enviada a jsonplaceholder.typicode.com/users…`, 'info');
  }

  // ─────────────────────────────────────────
  //  HELPER: buscar usuario por nombre (prompt)
  // ─────────────────────────────────────────
  _buscarPorNombre(accion) {
    if (!this._datosListos()) return;

    const entrada = prompt('Ingresa el nombre del usuario:');
    if (!entrada || entrada.trim() === '') {
      clog('⚠ No se ingresó ningún nombre.', 'warn');
      return;
    }

    const nombre = entrada.trim().toLowerCase();
    const usuario = this.usuarios.find(u => u.name.toLowerCase().includes(nombre));

    if (!usuario) {
      clog(`⚠ No se encontró usuario con nombre "${entrada}".`, 'warn');
      mostrarOutput(`
        <div class="error-card">
          <div class="error-icon">⚠</div>
          <div>
            <div class="error-title">Usuario no encontrado</div>
            <div class="error-sub">No existe ningún usuario cuyo nombre contenga "<strong>${entrada}</strong>".<br>
            Nombres disponibles: ${this.usuarios.map(u => u.name.split(' ')[0]).join(', ')}.</div>
          </div>
        </div>
      `);
      return;
    }

    clog(`ℹ Usuario encontrado: ${usuario.name} (ID: ${usuario.id})`, 'info');
    console.log('Usuario encontrado:', usuario);
    accion(usuario);
  }

  // ─────────────────────────────────────────
  //  HELPER: verificar datos disponibles
  // ─────────────────────────────────────────
  _datosListos() {
    if (this.usuarios.length === 0) {
      clog('⚠ Los datos aún no están disponibles. Espera unos segundos.', 'warn');
      return false;
    }
    return true;
  }

  // ─────────────────────────────────────────
  //  MÉTODO 01 — Listar nombres de todos los usuarios
  // ─────────────────────────────────────────
  listarNombres() {
    if (!this._datosListos()) return;
    setNavActivo('btn-1');
    clog(`ℹ Método: listarNombres() → ${this.usuarios.length} usuarios`, 'info');
    console.log('Nombres:', this.usuarios.map(u => u.name));

    const items = this.usuarios.map((u, i) => `
      <div class="name-chip">
        <span class="name-chip-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="name-chip-text">${u.name}</span>
      </div>
    `).join('');

    mostrarOutput(`
      <div class="result-header">
        <span class="result-method-badge">método 01</span>
        <span class="result-title">Todos los usuarios</span>
        <span class="result-count">${this.usuarios.length} registros</span>
      </div>
      <div class="names-grid">${items}</div>
    `);
  }

  // ─────────────────────────────────────────
  //  MÉTODO 02 — Info básica por nombre (username + email)
  // ─────────────────────────────────────────
  buscarInfoBasica() {
    if (!this._datosListos()) return;
    setNavActivo('btn-2');

    this._buscarPorNombre(u => {
      clog(`ℹ username: ${u.username} | email: ${u.email}`, 'info');

      mostrarOutput(`
        <div class="result-header">
          <span class="result-method-badge">método 02</span>
          <span class="result-title">Información básica</span>
        </div>
        <div class="user-card">
          <div class="user-card-header">
            <div class="user-avatar">${u.name.charAt(0)}</div>
            <div>
              <div class="user-card-name">${u.name}</div>
              <div class="user-card-id">ID · ${u.id}</div>
            </div>
          </div>
          <div class="user-card-body">
            <div class="info-row">
              <span class="info-label">Username</span>
              <span class="info-value highlight">@${u.username}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Correo electrónico</span>
              <span class="info-value">${u.email}</span>
            </div>
          </div>
        </div>
      `);
    });
  }

  // ─────────────────────────────────────────
  //  MÉTODO 03 — Dirección completa por nombre
  // ─────────────────────────────────────────
  buscarDireccion() {
    if (!this._datosListos()) return;
    setNavActivo('btn-3');

    this._buscarPorNombre(u => {
      const d = u.address;
      clog(`ℹ Dirección de ${u.name}: ${d.street}, ${d.suite}, ${d.city} (${d.zipcode})`, 'info');
      console.log('Dirección completa:', d);

      mostrarOutput(`
        <div class="result-header">
          <span class="result-method-badge">método 03</span>
          <span class="result-title">Dirección</span>
        </div>
        <div class="user-card">
          <div class="user-card-header">
            <div class="user-avatar">${u.name.charAt(0)}</div>
            <div>
              <div class="user-card-name">${u.name}</div>
              <div class="user-card-id">ID · ${u.id}</div>
            </div>
          </div>
          <div class="user-card-body">
            <div class="info-grid">
              <div class="info-row">
                <span class="info-label">Calle</span>
                <span class="info-value">${d.street}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Suite / Depto</span>
                <span class="info-value">${d.suite}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Ciudad</span>
                <span class="info-value">${d.city}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Código postal</span>
                <span class="info-value">${d.zipcode}</span>
              </div>
            </div>
            <div>
              <span class="info-label">Coordenadas geográficas</span>
              <div class="info-section">
                <div class="info-row">
                  <span class="info-label">Latitud</span>
                  <span class="info-value highlight">${d.geo.lat}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Longitud</span>
                  <span class="info-value highlight">${d.geo.lng}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `);
    });
  }

  // ─────────────────────────────────────────
  //  MÉTODO 04 — Info avanzada: teléfono, sitio web y compañía
  // ─────────────────────────────────────────
  buscarInfoAvanzada() {
    if (!this._datosListos()) return;
    setNavActivo('btn-4');

    this._buscarPorNombre(u => {
      const c = u.company;
      clog(`ℹ Info avanzada de ${u.name}: ${u.phone} | ${u.website} | ${c.name}`, 'info');
      console.log('Info avanzada:', { phone: u.phone, website: u.website, company: c });

      mostrarOutput(`
        <div class="result-header">
          <span class="result-method-badge">método 04</span>
          <span class="result-title">Información avanzada</span>
        </div>
        <div class="user-card">
          <div class="user-card-header">
            <div class="user-avatar">${u.name.charAt(0)}</div>
            <div>
              <div class="user-card-name">${u.name}</div>
              <div class="user-card-id">ID · ${u.id}</div>
            </div>
          </div>
          <div class="user-card-body">
            <div class="info-grid">
              <div class="info-row">
                <span class="info-label">Teléfono</span>
                <span class="info-value">${u.phone}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Sitio web</span>
                <span class="info-value highlight">${u.website}</span>
              </div>
            </div>
            <div>
              <span class="info-label">Compañía</span>
              <div class="info-section">
                <div class="info-row">
                  <span class="info-label">Nombre</span>
                  <span class="info-value">${c.name}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Catchphrase</span>
                  <span class="info-value" style="color:var(--amber);font-style:italic">"${c.catchPhrase}"</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Sector (bs)</span>
                  <span class="info-value">${c.bs}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `);
    });
  }

  // ─────────────────────────────────────────
  //  MÉTODO 05 — Listar todas las compañías y catchphrase
  // ─────────────────────────────────────────
  listarCompanias() {
    if (!this._datosListos()) return;
    setNavActivo('btn-5');
    clog(`ℹ Método: listarCompanias() → ${this.usuarios.length} compañías`, 'info');
    console.log('Compañías:', this.usuarios.map(u => ({ nombre: u.company.name, catchphrase: u.company.catchPhrase })));

    const items = this.usuarios.map(u => `
      <div class="company-card">
        <div class="company-icon">${u.company.name.charAt(0)}</div>
        <div>
          <div class="company-name">${u.company.name}</div>
          <div class="company-catchphrase">"${u.company.catchPhrase}"</div>
        </div>
      </div>
    `).join('');

    mostrarOutput(`
      <div class="result-header">
        <span class="result-method-badge">método 05</span>
        <span class="result-title">Compañías y Catchphrases</span>
        <span class="result-count">${this.usuarios.length} compañías</span>
      </div>
      <div class="company-list">${items}</div>
    `);
  }

  // ─────────────────────────────────────────
  //  MÉTODO 06 — Nombres ordenados alfabéticamente
  // ─────────────────────────────────────────
  listarNombresOrdenados() {
    if (!this._datosListos()) return;
    setNavActivo('btn-6');

    // Ordenar sin mutar el array original de la clase
    const ordenados = [...this.usuarios].sort((a, b) => a.name.localeCompare(b.name));
    clog(`ℹ Método: listarNombresOrdenados() → ordenados alfabéticamente`, 'info');
    console.log('Nombres ordenados:', ordenados.map(u => u.name));

    const items = ordenados.map((u, i) => `
      <div class="name-chip">
        <span class="name-chip-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="name-chip-text">${u.name}</span>
      </div>
    `).join('');

    mostrarOutput(`
      <div class="result-header">
        <span class="result-method-badge">método 06</span>
        <span class="result-title">Nombres — Orden alfabético</span>
        <span class="result-count">${ordenados.length} usuarios</span>
      </div>
      <div class="names-grid">${items}</div>
    `);
  }

  // ─────────────────────────────────────────
  //  HELPERS de UI internos
  // ─────────────────────────────────────────
  _actualizarEstado(ok) {
    const dot  = document.getElementById('status-dot');
    const text = document.getElementById('status-text');
    if (ok) {
      dot.className  = 'status-dot ok';
      text.textContent = `${this.usuarios.length} usuarios cargados`;
    } else {
      dot.className  = 'status-dot error';
      text.textContent = 'Error de conexión';
    }
  }

  _mostrarBienvenida() {
    document.getElementById('welcome-title').textContent = 'Datos listos';
    document.getElementById('welcome-sub').textContent  = 'Selecciona un método desde el panel izquierdo';
  }

  _mostrarErrorConexion(status) {
    mostrarOutput(`
      <div class="error-card">
        <div class="error-icon">✗</div>
        <div>
          <div class="error-title">Error de conexión (${status})</div>
          <div class="error-sub">No se pudo conectar con la API. Verifica tu conexión a internet e intenta nuevamente.</div>
        </div>
      </div>
    `);
  }
}

// ══════════════════════════════════════
//  Funciones auxiliares globales de UI
// ══════════════════════════════════════

function mostrarOutput(html) {
  document.getElementById('output-area').innerHTML = html;
}

function limpiarResultado() {
  document.getElementById('output-area').innerHTML = `
    <div class="welcome">
      <div class="welcome-icon">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </div>
      <div class="welcome-title">Selecciona un método</div>
      <div class="welcome-sub">Usa los botones del panel izquierdo</div>
    </div>
  `;
  setNavActivo(null);
}

function limpiarConsola() {
  document.getElementById('console-body').innerHTML = '';
}

function clog(msg, tipo = '') {
  const body = document.getElementById('console-body');
  const line  = document.createElement('div');
  line.className = 'clog ' + tipo;
  line.innerHTML = `<span class="clog-msg">${msg}</span>`;
  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
  console.log(msg);
}

function setNavActivo(id) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (id) document.getElementById(id)?.classList.add('active');
}

// ══════════════════════════════════════
//  Instanciar la clase (dispara el XHR)
// ══════════════════════════════════════
const app = new AdministradorUsuarios();
