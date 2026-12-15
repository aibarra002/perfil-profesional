const nombre = "Carolina Ibarra";
const rol = "Desarrolladora de Software Junior";
const ciudad = "Medellín, Colombia";
const aniosPractica = 1;
let disponible = true;
const correo = "carolina.ibarra@ejemplo.com";
const github = "https://github.com/aibarra002";
const frase = "Cada línea de código es un paso más hacia soluciones reales.";
let sitioWeb = null;

const tablaTipos = [
  { dato: "nombre", valor: nombre, tipo: typeof nombre },
  { dato: "rol", valor: rol, tipo: typeof rol },
  { dato: "ciudad", valor: ciudad, tipo: typeof ciudad },
  { dato: "aniosPractica", valor: aniosPractica, tipo: typeof aniosPractica },
  { dato: "disponible", valor: disponible, tipo: typeof disponible },
  { dato: "correo", valor: correo, tipo: typeof correo },
  { dato: "github", valor: github, tipo: typeof github },
  { dato: "frase", valor: frase, tipo: typeof frase },
  { dato: "sitioWeb", valor: sitioWeb, tipo: typeof sitioWeb }
];

console.table(tablaTipos);

const tarjetaPresentacion = `
PERFIL PROFESIONAL

Nombre:     ${nombre}
Rol:        ${rol}
Ciudad:     ${ciudad}
Práctica:   ${aniosPractica} año
Disponible: ${disponible ? "Sí, abierta a oportunidades" : "No disponible"}
Correo:     ${correo}
GitHub:     ${github}
Sitio Web:  ${sitioWeb === null ? "En construcción" : sitioWeb}
Frase:      "${frase}"
`;

console.log(tarjetaPresentacion);
