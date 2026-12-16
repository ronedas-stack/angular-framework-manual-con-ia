import{t as l}from"./chunk-CFiMYX9k.js";import{A as po,C as fy,D as jd,E as ia,I as uy,L as xc,M as qy,N as ra,O as oa,R as zi,T as hy,_ as Pd,a as Cy,b as Sd,c as Ey,d as Hy,f as I,g as Od,h as Nd,i as B,j as py,k as ol,l as Fn,m as Md,n as Ac,o as Dg,p as Km,r as Ad,s as Dy,t as ir,u as H,v as Rc,y as Sc}from"./main-MCTJLCZ4.js";import{t as s}from"./chunk-B8fpIH2K.js";var Q=(i,r)=>r.valor;var Y=(i,r)=>r.id;function K(i,r){if(i&1&&(oa(0,`p`,9),Hy(1,`Te quedan `),oa(2,`strong`),Hy(3),ia(),Hy(4,` tareas pendientes.`),ia()),i&2){let a=Dy();Dg(3),jd(a.pendientes())}}function W(i,r){i&1&&(oa(0,`p`,9),Hy(1,`¡Todo hecho! 🎉`),ia())}function Z(i,r){if(i&1){let a=Ey();oa(0,`button`,17),Od(`click`,function(){let l=Ac(a).$implicit,d=Dy();return Rc(d.filtro.set(l.valor))}),Hy(1),ia()}if(i&2){let a=r.$implicit,o=Dy();Pd(`activo`,o.filtro()===a.valor),Md(`aria-pressed`,o.filtro()===a.valor),Dg(),jd(a.texto)}}function ee(i,r){if(i&1){let a=Ey();oa(0,`input`,22,1),Od(`keydown.enter`,function(){Ac(a);let l=Cy(1),d=Dy().$implicit,y=Dy();return Rc(y.guardar(d.id,l))})(`keydown.escape`,function(){Ac(a);let l=Dy(2);return Rc(l.cancelar())})(`blur`,function(){Ac(a);let l=Cy(1),d=Dy().$implicit,y=Dy();return Rc(y.guardar(d.id,l))}),ia()}if(i&2){let a=Dy().$implicit;Ad(`value`,a.titulo)}}function te(i,r){if(i&1){let a=Ey();oa(0,`span`,23),Od(`dblclick`,function(){Ac(a);let l=Dy().$implicit,d=Dy();return Rc(d.editar(l.id))}),Hy(1),ia(),oa(2,`button`,24),Od(`click`,function(){Ac(a);let l=Dy().$implicit,d=Dy();return Rc(d.editar(l.id))}),Sd(3,`i`,25),ia()}if(i&2){let a=Dy().$implicit;Dg(),jd(a.titulo),Dg(),Md(`aria-label`,`Editar `+a.titulo)}}function ne(i,r){if(i&1){let a=Ey();oa(0,`li`)(1,`input`,18),Od(`change`,function(){let l=Ac(a).$implicit,d=Dy();return Rc(d.alternar(l.id))}),ia(),uy(2,ee,2,1,`input`,19)(3,te,4,2),oa(4,`button`,20),Od(`click`,function(){let l=Ac(a).$implicit,d=Dy();return Rc(d.eliminar(l.id))}),Sd(5,`i`,21),ia()()}if(i&2){let a=r.$implicit,o=Dy();Pd(`hecha`,a.hecha),Dg(),Ad(`checked`,a.hecha),Md(`aria-label`,`Marcar como hecha: `+a.titulo),Dg(),fy(o.editando()===a.id?2:3),Dg(2),Md(`aria-label`,`Eliminar `+a.titulo)}}function ae(i,r){i&1&&Hy(0,` No hay tareas. ¡Añade la primera! `)}function ie(i,r){i&1&&Hy(0,` No hay tareas en este filtro. `)}function re(i,r){if(i&1&&(oa(0,`li`,14),uy(1,ae,1,0)(2,ie,1,0),ia()),i&2){let a=Dy();Dg(),fy(a.tareas().length===0?1:2)}}var $=`angular-framework-manual-demo`;var z=[{id:1,titulo:`Instalar Node.js y Angular CLI`,hecha:!0},{id:2,titulo:`Crear el proyecto con ng new`,hecha:!1},{id:3,titulo:`Publicar en GitHub Pages`,hecha:!1}];var A=class i{host=I(Fn);tareas=zi(oe());filtro=zi(`todas`);editando=zi(null);filtros=[{valor:`todas`,texto:`Todas`},{valor:`pendientes`,texto:`Pendientes`},{valor:`hechas`,texto:`Hechas`}];pendientes=qy(()=>this.tareas().filter(r=>!r.hecha).length);visibles=qy(()=>{let r=this.filtro();return this.tareas().filter(a=>r===`todas`||r===`hechas`===a.hecha)});constructor(){ol(()=>{try{localStorage.setItem($,JSON.stringify(this.tareas()))}catch{}})}anadir(r,a){r.preventDefault();let o=a.value.trim();o&&(this.tareas.update(l=>[...l,{id:Date.now(),titulo:o,hecha:!1}]),a.value=``,a.focus())}alternar(r){this.tareas.update(a=>a.map(o=>o.id===r?B(H({},o),{hecha:!o.hecha}):o))}eliminar(r){this.tareas.update(a=>a.filter(o=>o.id!==r))}editar(r){this.editando.set(r),setTimeout(()=>this.host.nativeElement.querySelector(`.edicion`)?.focus())}guardar(r,a){if(this.editando()!==r)return;let o=a.value.trim();o&&this.tareas.update(l=>l.map(d=>d.id===r?B(H({},d),{titulo:o}):d)),this.editando.set(null)}cancelar(){this.editando.set(null)}restaurar(){this.tareas.set(z),this.filtro.set(`todas`),this.editando.set(null)}static ɵfac=function(a){return new(a||i)};static ɵcmp=Km({type:i,selectors:[[`app-gestor-demo`]],decls:24,vars:3,consts:[[`campo`,``],[`edicion`,``],[1,`barra`],[`aria-hidden`,`true`,1,`bi`,`bi-check2-square`],[`title`,`Tareas pendientes`,1,`insignia`],[1,`nueva`,3,`submit`],[`placeholder`,`¿Qué tienes que hacer?`,`aria-label`,`Nueva tarea`],[`type`,`submit`],[`aria-hidden`,`true`,1,`bi`,`bi-plus-lg`],[1,`resumen`],[`role`,`group`,`aria-label`,`Filtrar tareas`,1,`filtros`],[`type`,`button`,3,`activo`],[1,`lista`],[3,`hecha`],[1,`vacia`],[`type`,`button`,1,`restaurar`,3,`click`],[`aria-hidden`,`true`,1,`bi`,`bi-arrow-counterclockwise`],[`type`,`button`,3,`click`],[`type`,`checkbox`,3,`change`,`checked`],[`aria-label`,`Editar tarea`,1,`edicion`,3,`value`],[`type`,`button`,1,`accion`,`borrar`,3,`click`],[`aria-hidden`,`true`,1,`bi`,`bi-x-lg`],[`aria-label`,`Editar tarea`,1,`edicion`,3,`keydown.enter`,`keydown.escape`,`blur`,`value`],[1,`titulo`,3,`dblclick`],[`type`,`button`,1,`accion`,3,`click`],[`aria-hidden`,`true`,1,`bi`,`bi-pencil`]],template:function(a,o){if(a&1){let l=Ey();oa(0,`div`,2)(1,`span`),Sd(2,`i`,3),Hy(3,` Gestor de tareas`),ia(),oa(4,`span`,4),Hy(5),ia()(),oa(6,`form`,5),Od(`submit`,function(y){Ac(l);let H=Cy(8);return Rc(o.anadir(y,H))}),Sd(7,`input`,6,0),oa(9,`button`,7),Sd(10,`i`,8),Hy(11,` Añadir`),ia()(),uy(12,K,5,1,`p`,9)(13,W,2,0,`p`,9),oa(14,`div`,10),py(15,Z,2,4,`button`,11,Q),ia(),oa(17,`ul`,12),py(18,ne,6,6,`li`,13,Y,!1,re,3,1,`li`,14),ia(),oa(21,`button`,15),Od(`click`,function(){return o.restaurar()}),Sd(22,`i`,16),Hy(23,` Restaurar ejemplo
`),ia()}a&2&&(Dg(5),jd(o.pendientes()),Dg(7),fy(o.pendientes()>0?12:13),Dg(3),hy(o.filtros),Dg(3),hy(o.visibles()))},styles:[`[_nghost-%COMP%]{display:block}.barra[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;background:#0284c7;color:#fff;font-weight:700;padding:10px 16px;border-radius:8px;margin-bottom:14px}.insignia[_ngcontent-%COMP%]{min-width:26px;text-align:center;padding:1px 8px;border-radius:999px;background:#fff;color:#0284c7;font-size:.85rem}.nueva[_ngcontent-%COMP%]{display:flex;gap:8px}.nueva[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1;min-width:0;padding:8px 12px;font:inherit;font-size:.95rem;border:1px solid var(--%NS%borde-input);border-radius:6px;background:var(--%NS%fondo);color:var(--%NS%texto)}.nueva[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus{outline:none;border-color:#0284c7;box-shadow:0 0 0 3px #0284c726}.nueva[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .restaurar[_ngcontent-%COMP%]{padding:8px 16px;border:0;border-radius:6px;cursor:pointer;font:inherit;font-size:.9rem;font-weight:600;transition:background .2s}.nueva[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{background:#0284c7;color:#fff}.nueva[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background:#0f4ad4}.resumen[_ngcontent-%COMP%]{margin:12px 0 8px;font-size:.95rem;color:var(--%NS%texto-suave)}.lista[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.lista[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:8px 12px;border:1px solid var(--%NS%borde);border-radius:8px;background:var(--%NS%fondo);transition:border-color .2s,transform .15s}.lista[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{border-color:#0284c7;transform:translate(3px)}.lista[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]{width:18px;height:18px;accent-color:#0284c7;flex:none}.titulo[_ngcontent-%COMP%]{flex:1;cursor:text}.hecha[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%]{text-decoration:line-through;color:var(--%NS%texto-suave)}.edicion[_ngcontent-%COMP%]{flex:1;min-width:0;padding:4px 8px;font:inherit;border:1px solid #0284c7;border-radius:6px;background:var(--%NS%fondo);color:var(--%NS%texto)}.accion[_ngcontent-%COMP%]{border:0;background:none;color:#0284c7;cursor:pointer;font-size:1rem;padding:2px 6px;border-radius:6px}.accion[_ngcontent-%COMP%]:hover{background:#0284c71a}.borrar[_ngcontent-%COMP%]{color:#dc2626}.borrar[_ngcontent-%COMP%]:hover{background:#dc26261a}.filtros[_ngcontent-%COMP%]{display:flex;gap:6px;margin-bottom:10px}.filtros[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:4px 12px;border:1px solid var(--%NS%borde);border-radius:999px;cursor:pointer;background:var(--%NS%fondo);color:var(--%NS%texto);font:inherit;font-size:.85rem}.filtros[_ngcontent-%COMP%]   button.activo[_ngcontent-%COMP%]{background:#0284c7;border-color:#0284c7;color:#fff}.vacia[_ngcontent-%COMP%]{justify-content:center;color:var(--%NS%texto-suave)}.restaurar[_ngcontent-%COMP%]{margin-top:14px;background:transparent;color:#0284c7;border:1px solid #0284c7}.restaurar[_ngcontent-%COMP%]:hover{background:#0284c7;color:#fff}`]})};function oe(){try{let i=localStorage.getItem($);return i?JSON.parse(i):z}catch{return z}}var U=class i{static ɵfac=function(a){return new(a||i)};static ɵcmp=Km({type:i,selectors:[[`app-utilizacion`]],decls:856,vars:0,consts:[[1,`lead`],[`src`,`img/app-tareas.svg`,`alt`,`Ilustración de la aplicación Gestor de tareas: barra superior con enlaces Inicio, Tareas y Acerca de; formulario para añadir una tarea; lista de tareas con casillas y botón de eliminar; contador de tareas pendientes.`,`width`,`760`,`height`,`420`],[`data-lang`,`bash`,`data-file`,`Terminal`],[`data-lang`,`text`,`data-file`,`src/app/`],[1,`nota`],[`aria-hidden`,`true`,1,`bi`,`bi-info-circle-fill`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea.ts`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea-store.ts`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea-item/tarea-item.ts`],[`data-lang`,`html`,`data-file`,`src/app/tareas/tarea-item/tarea-item.html`],[`data-lang`,`css`,`data-file`,`src/app/tareas/tarea-item/tarea-item.css`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea-lista/tarea-lista.ts`],[`data-lang`,`html`,`data-file`,`src/app/tareas/tarea-lista/tarea-lista.html`],[1,`error-tipico`],[`aria-hidden`,`true`,1,`bi`,`bi-bug-fill`],[`data-lang`,`html`,`data-file`,`src/app/paginas/inicio/inicio.html`],[`data-lang`,`ts`,`data-file`,`src/app/paginas/inicio/inicio.ts`],[`data-lang`,`ts`,`data-file`,`src/app/app.routes.ts`],[`data-lang`,`ts`,`data-file`,`src/app/app.ts`],[`data-lang`,`html`,`data-file`,`src/app/app.html`],[`href`,`https://github.com/ronedas-stack/angular-framework-manual/tree/main/ejemplo`],[1,`demo-angular`],[1,`demo-cabecera`],[`aria-hidden`,`true`,1,`bi`,`bi-lightning-charge-fill`],[1,`chip`],[`routerLink`,`/funcionamiento`],[`data-lang`,`ts`,`data-file`,`src/app/demo/gestor-demo/gestor-demo.ts`],[`data-lang`,`html`,`data-file`,`src/app/demo/gestor-demo/gestor-demo.html`],[`href`,`https://angular.dev/errors`],[`src`,`img/build-deploy.svg`,`alt`,`Esquema de despliegue: ng build genera la carpeta dist con index.html, JS y CSS; esos ficheros se suben a la rama gh-pages de GitHub; GitHub Pages los publica en usuario.github.io/repositorio.`,`width`,`820`,`height`,`250`],[`data-lang`,`bash`,`data-file`,`Opción A: a mano`],[`data-lang`,`bash`,`data-file`,`Opción B: con angular-cli-ghpages (recomendada)`],[1,`ejercicio`],[`aria-hidden`,`true`,1,`bi`,`bi-pencil-square`]],template:function(a,o){a&1&&(po(0,`h1`),Hy(1,`4. Utilización: una aplicación base`),ra(),po(2,`p`,0),Hy(3,`Ya sabemos crear un proyecto y mostrar datos. Ahora construiremos una aplicación pequeña pero completa —un `),po(4,`strong`),Hy(5,`gestor de tareas`),ra(),Hy(6,`— con varias pantallas, componentes reutilizables, un servicio que guarda los datos y navegación entre páginas. Por el camino veremos cómo visualizar y comprobar los resultados.`),ra(),po(7,`figure`),Nd(8,`img`,1),po(9,`figcaption`),Hy(10,`Figura 6. La aplicación que vamos a construir (ilustración).`),ra()(),po(11,`h2`),Hy(12,`¿Cómo empezar a crear una aplicación base?`),ra(),po(13,`h3`),Hy(14,`1. Diseñar antes de programar`),ra(),po(15,`p`),Hy(16,`En Angular la interfaz se divide en `),po(17,`strong`),Hy(18,`componentes`),ra(),Hy(19,`: piezas con su propia lógica, plantilla y estilos que se pueden anidar y reutilizar. Antes de escribir código conviene dibujar la pantalla y decidir qué piezas habrá:`),ra(),po(20,`table`)(21,`thead`)(22,`tr`)(23,`th`),Hy(24,`Pieza`),ra(),po(25,`th`),Hy(26,`Tipo`),ra(),po(27,`th`),Hy(28,`Responsabilidad`),ra()()(),po(29,`tbody`)(30,`tr`)(31,`td`)(32,`code`),Hy(33,`App`),ra()(),po(34,`td`),Hy(35,`Componente raíz`),ra(),po(36,`td`),Hy(37,`Barra de navegación y hueco donde se pintan las páginas.`),ra()(),po(38,`tr`)(39,`td`)(40,`code`),Hy(41,`Inicio`),ra(),Hy(42,`, `),po(43,`code`),Hy(44,`Acerca`),ra(),Hy(45,`, `),po(46,`code`),Hy(47,`NoEncontrada`),ra()(),po(48,`td`),Hy(49,`Componentes «página»`),ra(),po(50,`td`),Hy(51,`Contenido de cada URL.`),ra()(),po(52,`tr`)(53,`td`)(54,`code`),Hy(55,`TareaLista`),ra()(),po(56,`td`),Hy(57,`Componente «página»`),ra(),po(58,`td`),Hy(59,`Formulario para añadir y lista de tareas.`),ra()(),po(60,`tr`)(61,`td`)(62,`code`),Hy(63,`TareaItem`),ra()(),po(64,`td`),Hy(65,`Componente reutilizable`),ra(),po(66,`td`),Hy(67,`Muestra `),po(68,`em`),Hy(69,`una`),ra(),Hy(70,` tarea; avisa al padre si se marca o se elimina.`),ra()(),po(71,`tr`)(72,`td`)(73,`code`),Hy(74,`TareaStore`),ra()(),po(75,`td`),Hy(76,`Servicio`),ra(),po(77,`td`),Hy(78,`Guarda las tareas (estado) y las persiste en `),po(79,`code`),Hy(80,`localStorage`),ra(),Hy(81,`.`),ra()(),po(82,`tr`)(83,`td`)(84,`code`),Hy(85,`Tarea`),ra()(),po(86,`td`),Hy(87,`Interfaz TypeScript`),ra(),po(88,`td`),Hy(89,`Define la forma de los datos de una tarea.`),ra()()()(),po(90,`h3`),Hy(91,`2. Crear el proyecto y generar las piezas con la CLI`),ra(),po(92,`p`),Hy(93,`En lugar de crear los ficheros a mano, usamos `),po(94,`code`),Hy(95,`ng generate`),ra(),Hy(96,` (abreviado `),po(97,`code`),Hy(98,`ng g`),ra(),Hy(99,`). La CLI crea los ficheros con la estructura y los nombres correctos:`),ra(),po(100,`pre`,2)(101,`code`),Hy(102,`$ ng new gestor-tareas --style=css --ssr=false
$ cd gestor-tareas

# Modelo de datos y servicio
$ ng generate interface tareas/tarea
$ ng generate service tareas/tarea-store

# Componentes
$ ng generate component tareas/tarea-item
$ ng generate component tareas/tarea-lista
$ ng generate component paginas/inicio
$ ng generate component paginas/acerca
$ ng generate component paginas/no-encontrada`),ra()(),po(103,`p`),Hy(104,`Cada `),po(105,`code`),Hy(106,`ng generate component`),ra(),Hy(107,` crea una carpeta con cuatro ficheros (por ejemplo `),po(108,`code`),Hy(109,`tarea-item.ts`),ra(),Hy(110,`, `),po(111,`code`),Hy(112,`tarea-item.html`),ra(),Hy(113,`, `),po(114,`code`),Hy(115,`tarea-item.css`),ra(),Hy(116,` y `),po(117,`code`),Hy(118,`tarea-item.spec.ts`),ra(),Hy(119,`). Al terminar, `),po(120,`code`),Hy(121,`src/app`),ra(),Hy(122,` queda así:`),ra(),po(123,`pre`,3)(124,`code`),Hy(125,`app.config.ts   app.routes.ts   app.ts   app.html   app.css
paginas/
  inicio/          inicio.ts, inicio.html, inicio.css
  acerca/          acerca.ts, acerca.html, acerca.css
  no-encontrada/   no-encontrada.ts, ...
tareas/
  tarea.ts         (interfaz)
  tarea-store.ts   (servicio)
  tarea-item/      tarea-item.ts, tarea-item.html, tarea-item.css
  tarea-lista/     tarea-lista.ts, tarea-lista.html, tarea-lista.css`),ra()(),po(126,`div`,4)(127,`strong`),Nd(128,`i`,5),Hy(129,` Truco: simular antes de crear`),ra(),po(130,`p`),Hy(131,`Añade `),po(132,`code`),Hy(133,`--dry-run`),ra(),Hy(134,` a cualquier `),po(135,`code`),Hy(136,`ng generate`),ra(),Hy(137,` para ver qué ficheros crearía sin crearlos realmente.`),ra()(),po(138,`h3`),Hy(139,`3. El modelo de datos`),ra(),po(140,`pre`,6)(141,`code`),Hy(142,`export interface Tarea {
  id: number;
  titulo: string;
  hecha: boolean;
}`),ra()(),po(143,`p`),Hy(144,`Una `),po(145,`strong`),Hy(146,`interfaz`),ra(),Hy(147,` no genera código JavaScript: solo sirve para que TypeScript compruebe que todas las tareas tienen esas tres propiedades con esos tipos. Si escribes `),po(148,`code`),Hy(149,`tarea.titlo`),ra(),Hy(150,`, el editor lo marcará en rojo antes de ejecutar nada.`),ra(),po(151,`h3`),Hy(152,`4. El servicio: un único lugar para los datos`),ra(),po(153,`p`),Hy(154,`Si cada componente guardara su propia copia de las tareas, sería muy difícil mantenerlas sincronizadas. Por eso el estado se centraliza en un `),po(155,`strong`),Hy(156,`servicio`),ra(),Hy(157,`. Con `),po(158,`code`),Hy(159,`providedIn: 'root'`),ra(),Hy(160,`, Angular crea `),po(161,`strong`),Hy(162,`una sola instancia`),ra(),Hy(163,` para toda la aplicación y se la entrega a quien la pida.`),ra(),po(164,`pre`,7)(165,`code`),Hy(166,`import { Injectable, computed, effect, signal } from '@angular/core';
import { Tarea } from './tarea';

const CLAVE = 'gestor-tareas';

@Injectable({ providedIn: 'root' })
export class TareaStore {
  // Estado privado: solo el servicio puede modificarlo
  private readonly _tareas = signal<Tarea[]>(this.cargar());

  // Estado p\xFAblico de solo lectura y valores derivados
  readonly tareas = this._tareas.asReadonly();
  readonly pendientes = computed(() => this._tareas().filter(t => !t.hecha).length);

  constructor() {
    // Cada vez que cambian las tareas, se guardan en el navegador
    effect(() => localStorage.setItem(CLAVE, JSON.stringify(this._tareas())));
  }

  agregar(titulo: string): void {
    const texto = titulo.trim();
    if (!texto) return;
    this._tareas.update(lista => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
  }

  alternar(id: number): void {
    this._tareas.update(lista =>
      lista.map(t => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }

  eliminar(id: number): void {
    this._tareas.update(lista => lista.filter(t => t.id !== id));
  }

  private cargar(): Tarea[] {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    } catch {
      return [];
    }
  }
}`),ra()(),po(167,`ul`)(168,`li`)(169,`code`),Hy(170,`computed()`),ra(),Hy(171,` crea una señal `),po(172,`strong`),Hy(173,`derivada`),ra(),Hy(174,`: `),po(175,`code`),Hy(176,`pendientes`),ra(),Hy(177,` se recalcula sola cuando cambia `),po(178,`code`),Hy(179,`_tareas`),ra(),Hy(180,`.`),ra(),po(181,`li`)(182,`code`),Hy(183,`effect()`),ra(),Hy(184,` ejecuta un efecto secundario (guardar en `),po(185,`code`),Hy(186,`localStorage`),ra(),Hy(187,`) cada vez que cambian las señales que lee.`),ra(),po(188,`li`),Hy(189,`Las actualizaciones crean `),po(190,`strong`),Hy(191,`arrays nuevos`),ra(),Hy(192,` (`),po(193,`code`),Hy(194,`[...lista, nueva]`),ra(),Hy(195,`, `),po(196,`code`),Hy(197,`map`),ra(),Hy(198,`, `),po(199,`code`),Hy(200,`filter`),ra(),Hy(201,`) en lugar de modificar el existente. Así Angular detecta el cambio de forma fiable.`),ra()(),po(202,`h3`),Hy(203,`5. Un componente reutilizable: `),po(204,`code`),Hy(205,`TareaItem`),ra()(),po(206,`p`),Hy(207,`Este componente no sabe nada del servicio: recibe una tarea desde su componente padre (`),po(208,`strong`),Hy(209,`entrada`),ra(),Hy(210,`) y le avisa cuando el usuario hace algo (`),po(211,`strong`),Hy(212,`salidas`),ra(),Hy(213,`). Gracias a eso se podría reutilizar en otra pantalla.`),ra(),po(214,`pre`,8)(215,`code`),Hy(216,`import { Component, input, output } from '@angular/core';
import { Tarea } from '../tarea';

@Component({
  selector: 'app-tarea-item',
  templateUrl: './tarea-item.html',
  styleUrl: './tarea-item.css'
})
export class TareaItem {
  readonly tarea = input.required<Tarea>();   // dato que llega del padre
  readonly alternar = output<number>();       // eventos que salen hacia el padre
  readonly eliminar = output<number>();
}`),ra()(),po(217,`pre`,9)(218,`code`),xc(),Hy(219,`<label [class.hecha]="tarea().hecha">
  <input type="checkbox"
         [checked]="tarea().hecha"
         (change)="alternar.emit(tarea().id)">
  {{ tarea().titulo }}
</label>
<button type="button"
        [attr.aria-label]="'Eliminar ' + tarea().titulo"
        (click)="eliminar.emit(tarea().id)">\u2715</button>`),Sc(),ra()(),po(220,`pre`,10)(221,`code`),Hy(222,`:host {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: .5rem .75rem;
  border-bottom: 1px solid #e2e8f0;
}
.hecha {
  text-decoration: line-through;
  color: #888;
}`),ra()(),po(223,`p`),Hy(224,`El selector especial `),po(225,`code`),Hy(226,`:host`),ra(),Hy(227,` se refiere a la propia etiqueta `),po(228,`code`),Hy(229,`<app-tarea-item>`),ra(),Hy(230,`. Estos estilos `),po(231,`strong`),Hy(232,`solo afectan a este componente`),ra(),Hy(233,`: aunque en otro sitio exista una clase `),po(234,`code`),Hy(235,`.hecha`),ra(),Hy(236,`, no se mezclan.`),ra(),po(237,`h3`),Hy(238,`6. La página de tareas: `),po(239,`code`),Hy(240,`TareaLista`),ra()(),po(241,`pre`,11)(242,`code`),Hy(243,`import { Component, inject } from '@angular/core';
import { TareaStore } from '../tarea-store';
import { TareaItem } from '../tarea-item/tarea-item';

@Component({
  selector: 'app-tarea-lista',
  imports: [TareaItem],
  templateUrl: './tarea-lista.html',
  styleUrl: './tarea-lista.css'
})
export class TareaLista {
  protected readonly store = inject(TareaStore);

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();          // evita que el formulario recargue la p\xE1gina
    this.store.agregar(campo.value);
    campo.value = '';
    campo.focus();
  }
}`),ra()(),po(244,`pre`,12)(245,`code`),xc(),Hy(246,`<h2>Mis tareas</h2>

<form class="nueva" (submit)="anadir($event, campo)">
  <input #campo placeholder="\xBFQu\xE9 tienes que hacer?" aria-label="Nueva tarea" required>
  <button type="submit">A\xF1adir</button>
</form>

@if (store.pendientes() > 0) {
  <p>Te quedan <strong>{{ store.pendientes() }}</strong> tareas pendientes.</p>
} @else {
  <p>\xA1Todo hecho! \u{1F389}</p>
}

<ul class="lista">
  @for (tarea of store.tareas(); track tarea.id) {
    <li>
      <app-tarea-item
        [tarea]="tarea"
        (alternar)="store.alternar($event)"
        (eliminar)="store.eliminar($event)" />
    </li>
  } @empty {
    <li class="vacia">No hay tareas. \xA1A\xF1ade la primera!</li>
  }
</ul>`),Sc(),ra()(),po(247,`ul`)(248,`li`)(249,`code`),Hy(250,`inject(TareaStore)`),ra(),Hy(251,` pide a Angular la instancia del servicio (`),po(252,`strong`),Hy(253,`inyección de dependencias`),ra(),Hy(254,`).`),ra(),po(255,`li`),Hy(256,`Para usar `),po(257,`code`),Hy(258,`<app-tarea-item>`),ra(),Hy(259,` en la plantilla hay que añadir `),po(260,`code`),Hy(261,`TareaItem`),ra(),Hy(262,` al array `),po(263,`code`),Hy(264,`imports`),ra(),Hy(265,` del componente.`),ra(),po(266,`li`)(267,`code`),Hy(268,`@if`),ra(),Hy(269,` / `),po(270,`code`),Hy(271,`@else`),ra(),Hy(272,` muestran un bloque u otro según una condición; `),po(273,`code`),Hy(274,`@for`),ra(),Hy(275,` repite un bloque por cada elemento y `),po(276,`code`),Hy(277,`@empty`),ra(),Hy(278,` se muestra si la lista está vacía. `),po(279,`code`),Hy(280,`track tarea.id`),ra(),Hy(281,` le dice a Angular cómo identificar cada elemento para no repintar la lista entera.`),ra(),po(282,`li`)(283,`code`),Hy(284,`[tarea]="tarea"`),ra(),Hy(285,` pasa el dato al hijo; `),po(286,`code`),Hy(287,`(alternar)="…"`),ra(),Hy(288,` escucha su salida, y `),po(289,`code`),Hy(290,`$event`),ra(),Hy(291,` contiene el valor emitido (el `),po(292,`code`),Hy(293,`id`),ra(),Hy(294,`).`),ra()(),po(295,`div`,13)(296,`strong`),Nd(297,`i`,14),Hy(298,` Error frecuente: «'app-tarea-item' is not a known element»`),ra(),po(299,`p`),Hy(300,`Has usado la etiqueta en la plantilla pero no has añadido el componente al array `),po(301,`code`),Hy(302,`imports`),ra(),Hy(303,`. Añade `),po(304,`code`),Hy(305,`TareaItem`),ra(),Hy(306,` a `),po(307,`code`),Hy(308,`imports: [TareaItem]`),ra(),Hy(309,` e impórtalo arriba del fichero.`),ra()(),po(310,`h3`),Hy(311,`7. Las páginas sencillas`),ra(),po(312,`pre`,15)(313,`code`),Hy(314,`<h2>Bienvenido al gestor de tareas</h2>
<p>Una aplicaci\xF3n de ejemplo para aprender Angular.</p>
<a routerLink="/tareas" class="boton">Ver mis tareas \u2192</a>`),ra()(),po(315,`pre`,16)(316,`code`),Hy(317,`import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {}`),ra()(),po(318,`p`)(319,`code`),Hy(320,`Acerca`),ra(),Hy(321,` y `),po(322,`code`),Hy(323,`NoEncontrada`),ra(),Hy(324,` se dejan como las genera la CLI, cambiando solo el texto de su plantilla.`),ra(),po(325,`h3`),Hy(326,`8. Las rutas: qué componente se ve en cada URL`),ra(),po(327,`pre`,17)(328,`code`),Hy(329,`import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio \xB7 Gestor de tareas' },
  {
    path: 'tareas',
    title: 'Mis tareas',
    loadComponent: () => import('./tareas/tarea-lista/tarea-lista').then(m => m.TareaLista)
  },
  {
    path: 'acerca',
    title: 'Acerca de',
    loadComponent: () => import('./paginas/acerca/acerca').then(m => m.Acerca)
  },
  { path: '**', component: NoEncontrada, title: 'P\xE1gina no encontrada' }
];`),ra()(),po(330,`p`)(331,`code`),Hy(332,`loadComponent`),ra(),Hy(333,` hace una `),po(334,`strong`),Hy(335,`carga diferida`),ra(),Hy(336,` (`),po(337,`em`),Hy(338,`lazy loading`),ra(),Hy(339,`): el código de esa página se descarga solo cuando el usuario navega a ella, y la carga inicial es más ligera. La ruta `),po(340,`code`),Hy(341,`'**'`),ra(),Hy(342,` captura cualquier URL desconocida y debe ir siempre la última. Las rutas ya están registradas en `),po(343,`code`),Hy(344,`app.config.ts`),ra(),Hy(345,` mediante `),po(346,`code`),Hy(347,`provideRouter(routes)`),ra(),Hy(348,`, que generó la CLI.`),ra(),po(349,`h3`),Hy(350,`9. El componente raíz: menú y hueco para las páginas`),ra(),po(351,`pre`,18)(352,`code`),Hy(353,`import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TareaStore } from './tareas/tarea-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly store = inject(TareaStore);
}`),ra()(),po(354,`pre`,19)(355,`code`),xc(),Hy(356,`<header class="barra">
  <span class="logo">\u2714 Gestor de tareas</span>
  <nav>
    <a routerLink="/" routerLinkActive="activo" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
    <a routerLink="/tareas" routerLinkActive="activo">
      Tareas <span class="insignia">{{ store.pendientes() }}</span>
    </a>
    <a routerLink="/acerca" routerLinkActive="activo">Acerca de</a>
  </nav>
</header>

<main class="contenedor">
  <router-outlet />
</main>`),Sc(),ra()(),po(357,`p`)(358,`code`),Hy(359,`<router-outlet />`),ra(),Hy(360,` es el hueco donde el enrutador pinta el componente de la URL actual. `),po(361,`code`),Hy(362,`routerLink`),ra(),Hy(363,` sustituye a `),po(364,`code`),Hy(365,`href`),ra(),Hy(366,`: navega `),po(367,`strong`),Hy(368,`sin recargar la página`),ra(),Hy(369,`. Como el contador de la barra y la lista usan el `),po(370,`strong`),Hy(371,`mismo servicio`),ra(),Hy(372,`, al marcar una tarea el número de la barra cambia al instante.`),ra(),po(373,`div`,13)(374,`strong`),Nd(375,`i`,14),Hy(376,` Error frecuente: usar `),po(377,`code`),Hy(378,`href`),ra(),Hy(379,` en lugar de `),po(380,`code`),Hy(381,`routerLink`),ra()(),po(382,`p`),Hy(383,`Con `),po(384,`code`),Hy(385,`<a href="/tareas">`),ra(),Hy(386,` el enlace funciona, pero el navegador recarga toda la aplicación y se pierde el estado en memoria. Dentro de la aplicación usa siempre `),po(387,`code`),Hy(388,`routerLink`),ra(),Hy(389,`.`),ra()(),po(390,`p`),Hy(391,`El código completo de la carpeta `),po(392,`code`),Hy(393,`src/`),ra(),Hy(394,` (incluidos los CSS) está en la carpeta `),po(395,`code`),Hy(396,`ejemplo/`),ra(),Hy(397,` del `),po(398,`a`,20),Hy(399,`repositorio del tutorial`),ra(),Hy(400,`. Para probarlo, crea un proyecto con `),po(401,`code`),Hy(402,`ng new`),ra(),Hy(403,` y sustituye su carpeta `),po(404,`code`),Hy(405,`src/`),ra(),Hy(406,` por la del ejemplo.`),ra(),po(407,`h2`),Hy(408,`Pruébala aquí: el gestor de tareas en vivo`),ra(),po(409,`p`),Hy(410,`El recuadro siguiente no es una captura: es el componente `),po(411,`code`),Hy(412,`GestorDemo`),ra(),Hy(413,` de esta misma aplicación Angular, colocado en la página con la etiqueta `),po(414,`code`),Hy(415,`<app-gestor-demo />`),ra(),Hy(416,`. Añade tareas, márcalas como hechas, edítalas (con el lápiz o con doble clic), fíltralas o bórralas; si recargas la página, siguen ahí porque se guardan en `),po(417,`code`),Hy(418,`localStorage`),ra(),Hy(419,`.`),ra(),po(420,`div`,21)(421,`div`,22),Nd(422,`i`,23),Hy(423,` Componente de Angular `),po(424,`span`,24),Hy(425,`signals · @if · @for`),ra()(),Nd(426,`app-gestor-demo`),ra(),po(427,`p`),Hy(428,`Es una versión reducida de la aplicación de este apartado, con todo en un solo componente. Aun así, usa las mismas piezas:`),ra(),po(429,`ul`)(430,`li`)(431,`strong`),Hy(432,`Señales`),ra(),Hy(433,`: `),po(434,`code`),Hy(435,`tareas = signal(...)`),ra(),Hy(436,` guarda el estado y `),po(437,`code`),Hy(438,`pendientes = computed(...)`),ra(),Hy(439,` se recalcula sola cuando cambia la lista.`),ra(),po(440,`li`)(441,`strong`),Hy(442,`Filtro y edición`),ra(),Hy(443,`: `),po(444,`code`),Hy(445,`filtro = signal(...)`),ra(),Hy(446,` y `),po(447,`code`),Hy(448,`visibles = computed(...)`),ra(),Hy(449,` muestran solo las tareas del filtro elegido; `),po(450,`code`),Hy(451,`editando = signal(...)`),ra(),Hy(452,` guarda qué tarea se está editando, y `),po(453,`code`),Hy(454,`(keydown.enter)`),ra(),Hy(455,` / `),po(456,`code`),Hy(457,`(keydown.escape)`),ra(),Hy(458,` guardan o cancelan el cambio.`),ra(),po(459,`li`)(460,`strong`),Hy(461,`Efecto`),ra(),Hy(462,`: `),po(463,`code`),Hy(464,`effect(...)`),ra(),Hy(465,` guarda la lista en el navegador cada vez que cambia.`),ra(),po(466,`li`)(467,`strong`),Hy(468,`Plantilla`),ra(),Hy(469,`: control de flujo con `),po(470,`code`),Hy(471,`@if`),ra(),Hy(472,`, `),po(473,`code`),Hy(474,`@for`),ra(),Hy(475,` y `),po(476,`code`),Hy(477,`@empty`),ra(),Hy(478,`, interpolación `),po(479,`code`),xc(),Hy(480,`{{ }}`),Sc(),ra(),Hy(481,`, enlaces de propiedad (`),po(482,`code`),Hy(483,`[checked]`),ra(),Hy(484,`, `),po(485,`code`),Hy(486,`[class.hecha]`),ra(),Hy(487,`) y de evento (`),po(488,`code`),Hy(489,`(submit)`),ra(),Hy(490,`, `),po(491,`code`),Hy(492,`(click)`),ra(),Hy(493,`).`),ra(),po(494,`li`)(495,`strong`),Hy(496,`Variable de plantilla`),ra(),Hy(497,`: `),po(498,`code`),Hy(499,`#campo`),ra(),Hy(500,` da acceso al `),po(501,`code`),Hy(502,`<input>`),ra(),Hy(503,` desde el método `),po(504,`code`),Hy(505,`anadir()`),ra(),Hy(506,`.`),ra()(),po(507,`div`,4)(508,`strong`),Nd(509,`i`,5),Hy(510,` Un componente dentro de otro`),ra(),po(511,`p`),Hy(512,`Para mostrarlo, el componente de esta página añade `),po(513,`code`),Hy(514,`GestorDemo`),ra(),Hy(515,` a su lista `),po(516,`code`),Hy(517,`imports`),ra(),Hy(518,` y escribe su selector en la plantilla, igual que `),po(519,`code`),Hy(520,`TareaLista`),ra(),Hy(521,` usa `),po(522,`code`),Hy(523,`<app-tarea-item>`),ra(),Hy(524,`. Como toda la web se compila con `),po(525,`code`),Hy(526,`ng build`),ra(),Hy(527,`, la plantilla se traduce a JavaScript antes de publicarla (compilación AOT, `),po(528,`a`,25),Hy(529,`apartado 5`),ra(),Hy(530,`).`),ra()(),po(531,`pre`,26)(532,`code`),Hy(533,`import { Component, ElementRef, computed, effect, inject, signal } from '@angular/core';

interface Tarea {
  id: number;
  titulo: string;
  hecha: boolean;
}

type Filtro = 'todas' | 'pendientes' | 'hechas';

const CLAVE = 'angular-framework-manual-demo';
const EJEMPLO: Tarea[] = [
  { id: 1, titulo: 'Instalar Node.js y Angular CLI', hecha: true },
  { id: 2, titulo: 'Crear el proyecto con ng new', hecha: false },
  { id: 3, titulo: 'Publicar en GitHub Pages', hecha: false }
];

/** Versi\xF3n reducida del \xABGestor de tareas\xBB del apartado 4 */
@Component({
  selector: 'app-gestor-demo',
  templateUrl: './gestor-demo.html',
  styleUrl: './gestor-demo.css'
})
export class GestorDemo {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // Estado: se\xF1ales con la lista, el filtro activo y la tarea que se est\xE1 editando
  protected readonly tareas = signal<Tarea[]>(cargar());
  protected readonly filtro = signal<Filtro>('todas');
  protected readonly editando = signal<number | null>(null);
  protected readonly filtros: { valor: Filtro; texto: string }[] = [
    { valor: 'todas', texto: 'Todas' },
    { valor: 'pendientes', texto: 'Pendientes' },
    { valor: 'hechas', texto: 'Hechas' }
  ];

  // Valores derivados: se recalculan solo cuando cambian las se\xF1ales de las que dependen
  protected readonly pendientes = computed(() => this.tareas().filter((t) => !t.hecha).length);
  protected readonly visibles = computed(() => {
    const filtro = this.filtro();
    return this.tareas().filter((t) => filtro === 'todas' || (filtro === 'hechas') === t.hecha);
  });

  constructor() {
    // Efecto: cada vez que cambian las tareas, se guardan en el navegador
    effect(() => {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(this.tareas()));
      } catch {
        // Navegaci\xF3n privada: la demo funciona, pero no se guarda
      }
    });
  }

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;
    this.tareas.update((lista) => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
    campo.value = '';
    campo.focus();
  }

  protected alternar(id: number): void {
    this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  protected eliminar(id: number): void {
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  protected editar(id: number): void {
    this.editando.set(id);
    // Cuando Angular haya pintado el campo de edici\xF3n, se le pone el foco
    setTimeout(() => this.host.nativeElement.querySelector<HTMLInputElement>('.edicion')?.focus());
  }

  protected guardar(id: number, campo: HTMLInputElement): void {
    if (this.editando() !== id) return; // ya se guard\xF3 o se cancel\xF3 (evita el doble guardado del blur)
    const texto = campo.value.trim();
    if (texto) {
      this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, titulo: texto } : t)));
    }
    this.editando.set(null);
  }

  protected cancelar(): void {
    this.editando.set(null);
  }

  protected restaurar(): void {
    this.tareas.set(EJEMPLO);
    this.filtro.set('todas');
    this.editando.set(null);
  }
}

function cargar(): Tarea[] {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? (JSON.parse(guardado) as Tarea[]) : EJEMPLO;
  } catch {
    return EJEMPLO;
  }
}`),ra()(),po(534,`pre`,27)(535,`code`),xc(),Hy(536,`<div class="barra">
  <span><i class="bi bi-check2-square" aria-hidden="true"></i> Gestor de tareas</span>
  <span class="insignia" title="Tareas pendientes">{{ pendientes() }}</span>
</div>

<form class="nueva" (submit)="anadir($event, campo)">
  <input #campo placeholder="\xBFQu\xE9 tienes que hacer?" aria-label="Nueva tarea">
  <button type="submit"><i class="bi bi-plus-lg" aria-hidden="true"></i> A\xF1adir</button>
</form>

@if (pendientes() > 0) {
  <p class="resumen">Te quedan <strong>{{ pendientes() }}</strong> tareas pendientes.</p>
} @else {
  <p class="resumen">\xA1Todo hecho! \u{1F389}</p>
}

<div class="filtros" role="group" aria-label="Filtrar tareas">
  @for (f of filtros; track f.valor) {
    <button type="button" [class.activo]="filtro() === f.valor" [attr.aria-pressed]="filtro() === f.valor"
            (click)="filtro.set(f.valor)">{{ f.texto }}</button>
  }
</div>

<ul class="lista">
  @for (tarea of visibles(); track tarea.id) {
    <li [class.hecha]="tarea.hecha">
      <input type="checkbox" [checked]="tarea.hecha" (change)="alternar(tarea.id)"
             [attr.aria-label]="'Marcar como hecha: ' + tarea.titulo">
      @if (editando() === tarea.id) {
        <input #edicion class="edicion" [value]="tarea.titulo" aria-label="Editar tarea"
               (keydown.enter)="guardar(tarea.id, edicion)" (keydown.escape)="cancelar()"
               (blur)="guardar(tarea.id, edicion)">
      } @else {
        <span class="titulo" (dblclick)="editar(tarea.id)">{{ tarea.titulo }}</span>
        <button type="button" class="accion" [attr.aria-label]="'Editar ' + tarea.titulo"
                (click)="editar(tarea.id)">
          <i class="bi bi-pencil" aria-hidden="true"></i>
        </button>
      }
      <button type="button" class="accion borrar" [attr.aria-label]="'Eliminar ' + tarea.titulo"
              (click)="eliminar(tarea.id)">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
    </li>
  } @empty {
    <li class="vacia">
      @if (tareas().length === 0) { No hay tareas. \xA1A\xF1ade la primera! } @else { No hay tareas en este filtro. }
    </li>
  }
</ul>

<button type="button" class="restaurar" (click)="restaurar()">
  <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Restaurar ejemplo
</button>`),Sc(),ra()(),po(537,`h2`),Hy(538,`¿Cómo visualizar los resultados de la ejecución?`),ra(),po(539,`h3`),Hy(540,`En desarrollo: `),po(541,`code`),Hy(542,`ng serve`),ra()(),po(543,`pre`,2)(544,`code`),Hy(545,`$ ng serve -o`),ra()(),po(546,`p`),Hy(547,`Abre `),po(548,`code`),Hy(549,`http://localhost:4200/`),ra(),Hy(550,`, añade tareas, márcalas y recarga la página: siguen ahí porque se guardan en `),po(551,`code`),Hy(552,`localStorage`),ra(),Hy(553,`. Prueba también una URL inventada, como `),po(554,`code`),Hy(555,`/no-existe`),ra(),Hy(556,`, para ver la página de error.`),ra(),po(557,`h3`),Hy(558,`Dónde mirar cuando algo falla`),ra(),po(559,`table`)(560,`thead`)(561,`tr`)(562,`th`),Hy(563,`Herramienta`),ra(),po(564,`th`),Hy(565,`Qué muestra`),ra()()(),po(566,`tbody`)(567,`tr`)(568,`td`)(569,`strong`),Hy(570,`Terminal de `),po(571,`code`),Hy(572,`ng serve`),ra()()(),po(573,`td`),Hy(574,`Errores de compilación de TypeScript y de plantillas, con fichero y línea (por ejemplo `),po(575,`code`),Hy(576,`NG8001`),ra(),Hy(577,` o `),po(578,`code`),Hy(579,`TS2339`),ra(),Hy(580,`).`),ra()(),po(581,`tr`)(582,`td`)(583,`strong`),Hy(584,`Superposición en el navegador`),ra()(),po(585,`td`),Hy(586,`Si la compilación falla, el servidor muestra el mismo error encima de la página.`),ra()(),po(587,`tr`)(588,`td`)(589,`strong`),Hy(590,`Consola de DevTools`),ra(),Hy(591,` (`),po(592,`kbd`),Hy(593,`F12`),ra(),Hy(594,`)`),ra(),po(595,`td`),Hy(596,`Errores en tiempo de ejecución y los `),po(597,`code`),Hy(598,`console.log()`),ra(),Hy(599,` que pongas en tu código.`),ra()(),po(600,`tr`)(601,`td`)(602,`strong`),Hy(603,`Pestaña Application`),ra(),Hy(604,` de DevTools`),ra(),po(605,`td`),Hy(606,`Contenido de `),po(607,`code`),Hy(608,`localStorage`),ra(),Hy(609,` (clave `),po(610,`code`),Hy(611,`gestor-tareas`),ra(),Hy(612,`).`),ra()(),po(613,`tr`)(614,`td`)(615,`strong`),Hy(616,`Angular DevTools`),ra()(),po(617,`td`),Hy(618,`Árbol de componentes, valores de sus entradas y señales, y un perfilador de rendimiento.`),ra()()()(),po(619,`div`,4)(620,`strong`),Nd(621,`i`,5),Hy(622,` Los códigos de error ayudan`),ra(),po(623,`p`),Hy(624,`Los errores de Angular tienen un código como `),po(625,`code`),Hy(626,`NG0100`),ra(),Hy(627,` o `),po(628,`code`),Hy(629,`NG8001`),ra(),Hy(630,`. Busca ese código en `),po(631,`a`,28),Hy(632,`angular.dev/errors`),ra(),Hy(633,` para leer la explicación oficial y la solución.`),ra()(),po(634,`h3`),Hy(635,`Pruebas automáticas: `),po(636,`code`),Hy(637,`ng test`),ra()(),po(638,`p`),Hy(639,`Cada componente generado trae un fichero `),po(640,`code`),Hy(641,`.spec.ts`),ra(),Hy(642,` con una prueba mínima. `),po(643,`code`),Hy(644,`ng test`),ra(),Hy(645,` las ejecuta todas (en los proyectos nuevos, con el ejecutor Vitest) y muestra el resultado en la terminal. Es buena costumbre ejecutarlo antes de cada entrega.`),ra(),po(646,`h3`),Hy(647,`Versión de producción: `),po(648,`code`),Hy(649,`ng build`),ra()(),po(650,`pre`,2)(651,`code`),Hy(652,`$ ng build`),ra()(),po(653,`p`),Hy(654,`Compila en modo producción (código minimizado, sin herramientas de depuración) y deja el resultado en `),po(655,`code`),Hy(656,`dist/gestor-tareas/browser/`),ra(),Hy(657,`: un `),po(658,`code`),Hy(659,`index.html`),ra(),Hy(660,`, varios ficheros `),po(661,`code`),Hy(662,`.js`),ra(),Hy(663,` y un `),po(664,`code`),Hy(665,`.css`),ra(),Hy(666,` con un código (`),po(667,`em`),Hy(668,`hash`),ra(),Hy(669,`) en el nombre. Para probarlo hace falta un servidor web:`),ra(),po(670,`pre`,2)(671,`code`),Hy(672,`$ npx http-server dist/gestor-tareas/browser -p 8080`),ra()(),po(673,`div`,13)(674,`strong`),Nd(675,`i`,14),Hy(676,` Error frecuente: abrir `),po(677,`code`),Hy(678,`dist/…/index.html`),ra(),Hy(679,` con doble clic`),ra(),po(680,`p`),Hy(681,`La página sale en blanco y la consola muestra errores de CORS o «Failed to load module script». Las aplicaciones Angular usan módulos JavaScript y no funcionan con `),po(682,`code`),Hy(683,`file://`),ra(),Hy(684,`: hay que servirlas siempre con un servidor web.`),ra()(),po(685,`h3`),Hy(686,`Publicar en GitHub Pages`),ra(),po(687,`figure`),Nd(688,`img`,29),po(689,`figcaption`),Hy(690,`Figura 7. Del código fuente a una URL pública.`),ra()(),po(691,`p`),Hy(692,`GitHub Pages publica un repositorio en `),po(693,`code`),Hy(694,`https://USUARIO.github.io/REPOSITORIO/`),ra(),Hy(695,`. Fíjate en que la aplicación `),po(696,`strong`),Hy(697,`no está en la raíz del dominio`),ra(),Hy(698,`, sino en la subcarpeta `),po(699,`code`),Hy(700,`/REPOSITORIO/`),ra(),Hy(701,`. Por eso hay que compilar indicando esa ruta base:`),ra(),po(702,`pre`,30)(703,`code`),Hy(704,`$ ng build --base-href /gestor-tareas/
# Copiar index.html como 404.html para que funcionen las rutas al recargar
$ cp dist/gestor-tareas/browser/index.html dist/gestor-tareas/browser/404.html
# Subir el contenido de dist/gestor-tareas/browser a la rama gh-pages`),ra()(),po(705,`pre`,31)(706,`code`),Hy(707,`$ ng add angular-cli-ghpages
$ ng deploy --base-href=/gestor-tareas/`),ra()(),po(708,`p`),Hy(709,`Con la opción B, `),po(710,`code`),Hy(711,`ng deploy`),ra(),Hy(712,` compila, sube el resultado a la rama `),po(713,`code`),Hy(714,`gh-pages`),ra(),Hy(715,` y añade los ficheros auxiliares. Después, en GitHub, ve a `),po(716,`em`),Hy(717,`Settings → Pages`),ra(),Hy(718,` y elige la rama `),po(719,`code`),Hy(720,`gh-pages`),ra(),Hy(721,` como origen.`),ra(),po(722,`div`,13)(723,`strong`),Nd(724,`i`,14),Hy(725,` Error frecuente: página en blanco en GitHub Pages con errores 404 en la consola`),ra(),po(726,`p`),Hy(727,`Casi siempre es el `),po(728,`code`),Hy(729,`--base-href`),ra(),Hy(730,`: sin él, el navegador busca los ficheros en `),po(731,`code`),Hy(732,`USUARIO.github.io/main-XXXX.js`),ra(),Hy(733,` en lugar de `),po(734,`code`),Hy(735,`USUARIO.github.io/gestor-tareas/main-XXXX.js`),ra(),Hy(736,`. Recuerda las dos barras: `),po(737,`code`),Hy(738,`/gestor-tareas/`),ra(),Hy(739,`.`),ra()(),po(740,`h2`),Hy(741,`Resumen de comandos de la CLI`),ra(),po(742,`table`)(743,`thead`)(744,`tr`)(745,`th`),Hy(746,`Comando`),ra(),po(747,`th`),Hy(748,`Abreviatura`),ra(),po(749,`th`),Hy(750,`Uso`),ra()()(),po(751,`tbody`)(752,`tr`)(753,`td`)(754,`code`),Hy(755,`ng new <nombre>`),ra()(),po(756,`td`),Hy(757,`—`),ra(),po(758,`td`),Hy(759,`Crear un proyecto.`),ra()(),po(760,`tr`)(761,`td`)(762,`code`),Hy(763,`ng serve`),ra()(),po(764,`td`)(765,`code`),Hy(766,`ng s`),ra()(),po(767,`td`),Hy(768,`Servidor de desarrollo con recarga automática.`),ra()(),po(769,`tr`)(770,`td`)(771,`code`),Hy(772,`ng generate component <ruta>`),ra()(),po(773,`td`)(774,`code`),Hy(775,`ng g c`),ra()(),po(776,`td`),Hy(777,`Crear un componente.`),ra()(),po(778,`tr`)(779,`td`)(780,`code`),Hy(781,`ng generate service <ruta>`),ra()(),po(782,`td`)(783,`code`),Hy(784,`ng g s`),ra()(),po(785,`td`),Hy(786,`Crear un servicio.`),ra()(),po(787,`tr`)(788,`td`)(789,`code`),Hy(790,`ng generate interface <ruta>`),ra()(),po(791,`td`)(792,`code`),Hy(793,`ng g i`),ra()(),po(794,`td`),Hy(795,`Crear una interfaz.`),ra()(),po(796,`tr`)(797,`td`)(798,`code`),Hy(799,`ng build`),ra()(),po(800,`td`)(801,`code`),Hy(802,`ng b`),ra()(),po(803,`td`),Hy(804,`Compilar para producción en `),po(805,`code`),Hy(806,`dist/`),ra(),Hy(807,`.`),ra()(),po(808,`tr`)(809,`td`)(810,`code`),Hy(811,`ng test`),ra()(),po(812,`td`)(813,`code`),Hy(814,`ng t`),ra()(),po(815,`td`),Hy(816,`Ejecutar las pruebas unitarias.`),ra()(),po(817,`tr`)(818,`td`)(819,`code`),Hy(820,`ng add <paquete>`),ra()(),po(821,`td`),Hy(822,`—`),ra(),po(823,`td`),Hy(824,`Instalar y configurar una librería.`),ra()(),po(825,`tr`)(826,`td`)(827,`code`),Hy(828,`ng update`),ra()(),po(829,`td`),Hy(830,`—`),ra(),po(831,`td`),Hy(832,`Actualizar Angular y migrar el código.`),ra()(),po(833,`tr`)(834,`td`)(835,`code`),Hy(836,`ng deploy`),ra()(),po(837,`td`),Hy(838,`—`),ra(),po(839,`td`),Hy(840,`Publicar (requiere un paquete de despliegue).`),ra()()()(),po(841,`div`,32)(842,`strong`),Nd(843,`i`,33),Hy(844,` Prueba tú`),ra(),po(845,`p`),Hy(846,`Añade al servicio un método `),po(847,`code`),Hy(848,`limpiarHechas()`),ra(),Hy(849,` que elimine todas las tareas completadas, y un botón en `),po(850,`code`),Hy(851,`TareaLista`),ra(),Hy(852,` que lo llame. Muestra el botón solo si hay alguna tarea hecha (pista: otra señal `),po(853,`code`),Hy(854,`computed`),ra(),Hy(855,`).`),ra()())},dependencies:[ir,l,s,A],encapsulation:2})};export{U as Utilizacion};