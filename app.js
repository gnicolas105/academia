const app = document.getElementById("app");
const CLAVE = "academia-japo-vistas";
const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } };
const vistas = (c) => c.clases.filter((l) => leer()[l.video]).length;
const porc = (c) => (c.clases.length ? Math.round((100 * vistas(c)) / c.clases.length) : 0);
const mini = (v) => `https://i.ytimg.com/vi/${v}/mqdefault.jpg`;

function inicio() {
  app.innerHTML = `
    <section class="banner"><h1>Campus virtual</h1><p>Entrá a un curso y seguí donde lo dejaste.</p></section>
    <h2 class="titulo">Cursos</h2>
    <div class="grilla">${tarjetaPaga()}${CURSOS.map(tarjeta).join("")}</div>`;
}

function tarjetaPaga() {
  return `<a class="tarjeta" href="#/completo">
    <div class="tapa tapa-texto"><em class="chapa paga">Curso pago</em><b>SHOW<br>COMPLETO</b></div>
    <small>${PAGO.modulos.length} módulos</small><h2>${PAGO.titulo}</h2><p>${PAGO.bajada}</p><small>Instructor: japo.ok</small></a>`;
}

function tarjeta(c) {
  const hay = c.clases.length;
  const cuerpo = `
    <div class="tapa">${hay ? `<img src="${mini(c.clases[0].video)}" alt=""><em class="chapa">Gratis</em>` : "<span>Próximamente</span>"}</div>
    <small>${c.area}${hay ? ` · ${hay} lecciones` : ""}</small><h2>${c.titulo}</h2><p>${c.resumen}</p>
    ${hay ? `<div class="barra"><i style="width:${porc(c)}%"></i></div><small>${porc(c)}% visto · Instructor: japo.ok</small>` : ""}`;
  return hay ? `<a class="tarjeta" href="#/curso/${c.id}/1">${cuerpo}</a>` : `<div class="tarjeta apagada">${cuerpo}</div>`;
}

const CONTACTO = "https://www.instagram.com/detrasdelshow.ok/";
const consultar = (texto) => `<a class="boton" href="${CONTACTO}" target="_blank" rel="noopener">${texto}</a>`;

function completo() {
  const listos = PAGO.modulos.filter((m) => m.listo).length;
  app.innerHTML = `
    <section class="portada">
      <small>Curso completo · ${PAGO.modulos.length} módulos</small>
      <h1>${PAGO.titulo}</h1>
      <p>${PAGO.bajada}</p>
      <p class="precio">${PAGO.precio} <span>precio de lanzamiento, en pesos argentinos</span></p>
      ${consultar("Quiero el curso")} <a class="boton borde" href="#/completo/muestra">Ver una muestra</a>
      <p class="aviso">Hoy está grabado ${listos} de ${PAGO.modulos.length} módulos. El resto se publica a medida que sale.</p>
    </section>
    <h2 class="titulo">Qué vas a aprender</h2>
    <ul class="modulos">${PAGO.modulos.map((m, i) => `
      <li><b>${i + 1}</b><div><h3>${m.titulo}</h3><p>${m.clases}</p><p class="logro">Al terminar podés: ${m.logro.toLowerCase()}.</p></div>
      <em class="${m.listo ? "si" : ""}">${m.listo ? "Disponible" : "En preparación"}</em></li>`).join("")}</ul>
    <h2 class="titulo">Con cada módulo</h2>
    <div class="grilla">
      <div class="tarjeta"><h2>El show para descargar</h2><p>Para comparar con el tuyo si algo no te sale.</p></div>
      <div class="tarjeta"><h2>Guía en PDF</h2><p>Los pasos y comandos, para tener a mano.</p></div>
      <div class="tarjeta"><h2>Tarea práctica</h2><p>Para hacerlo en tu computadora con tu propio rider.</p></div>
    </div>
    <h2 class="titulo" id="muestra">Muestra gratis: cómo dejar el show ordenado</h2>
    <div class="video"><iframe src="https://www.youtube.com/embed/${PAGO.muestra}?rel=0" title="Muestra del curso" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
    <h2 class="titulo">Preguntas</h2>
    <details><summary>¿Necesito una consola?</summary><p>No. Se practica con grandMA2 onPC en tu computadora.</p></details>
    <details><summary>¿Puedo manejar luces reales con onPC?</summary><p>onPC sirve para programar y practicar. Para sacar DMX a equipos reales hace falta hardware compatible de MA.</p></details>
    <details><summary>¿Qué tengo que saber antes?</summary><p>Lo que enseña el <a href="#/curso/grandma2/1">curso gratis</a>: patch, grupos, presets y cues.</p></details>
    <section class="portada">${consultar("Escribime por Instagram")}</section>`;
}

function clase(c, n) {
  const l = c.clases[n - 1];
  const vista = !!leer()[l.video];
  app.innerHTML = `
    <div class="aula">
      <section>
        <div class="video"><iframe src="https://www.youtube.com/embed/${l.video}?rel=0" title="${l.titulo}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
        <small>${c.titulo} · Clase ${n} de ${c.clases.length}</small>
        <h1>${l.titulo}</h1>
        <div class="acciones">
          <button class="boton" id="marcar">${vista ? "Vista ✓" : "Marcar como vista"}</button>
          ${n < c.clases.length ? `<a class="boton borde" href="#/curso/${c.id}/${n + 1}">Siguiente clase</a>` : ""}
          <a class="boton borde" href="#/clases">Quiero clases particulares</a>
        </div>
      </section>
      <ol>${c.clases.map((x, i) => `<li class="${i + 1 === n ? "activa" : ""}"><a href="#/curso/${c.id}/${i + 1}">${leer()[x.video] ? "✓ " : ""}${x.titulo}</a></li>`).join("")}</ol>
    </div>`;
  document.getElementById("marcar").onclick = () => {
    const d = leer();
    d[l.video] = !d[l.video];
    localStorage.setItem(CLAVE, JSON.stringify(d));
    clase(c, n);
  };
}

function particulares() {
  app.innerHTML = `
    <section class="portada">
      <h1>Clases particulares de grandMA2</h1>
      <p>Online, una persona a la vez, sobre tu propia computadora y con el show que quieras armar.</p>
      <p>Contame qué sabés y qué querés lograr, y coordinamos día y horario.</p>
      <a class="boton" href="https://www.instagram.com/detrasdelshow.ok/" target="_blank" rel="noopener">Escribime por Instagram</a>
    </section>`;
}

function ruta() {
  const [, vista, id, n] = location.hash.split("/");
  const c = CURSOS.find((x) => x.id === id);
  if (vista === "curso" && c && c.clases[n - 1]) clase(c, Number(n));
  else if (vista === "clases") particulares();
  else if (vista === "completo") completo();
  else inicio();
  window.scrollTo(0, 0);
  if (id === "muestra") document.getElementById("muestra").scrollIntoView();
}
window.addEventListener("hashchange", ruta);
ruta();
