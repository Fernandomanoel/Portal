/**
 * Desenhos em SVG vindos de dados da aula (placas, veículos, partes do carro) entram como texto. Antes de ir para
 * a tela, só passam as tags e os atributos de desenho abaixo: nada de script, evento, link ou estilo solto.
 */
const TAGS = new Set(["svg", "g", "path", "circle", "ellipse", "rect", "polygon", "polyline", "line", "text", "tspan", "defs", "lineargradient", "radialgradient", "stop"]);

const ATRIBUTOS = new Set([
  "id", "viewbox", "d", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "points", "fill", "stroke",
  "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-opacity", "fill-opacity", "opacity", "transform",
  "font-size", "font-weight", "font-family", "text-anchor", "dominant-baseline", "letter-spacing", "offset", "stop-color", "stop-opacity",
  "gradientunits", "fill-rule", "clip-rule",
]);

/** Valores de `fill`/`stroke` aceitos: cor, `none`, `transparent`, `currentColor`; `url(#id)` só para gradiente interno. */
const VALOR_SEGURO = /^(?!.*(?:javascript:|data:|expression\())[\w\s#%.,()+\-/:]*$/i;

const escapar = (texto: string) => texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function serializar(no: Element): string {
  const tag = no.localName;
  if (!TAGS.has(tag.toLowerCase())) return "";
  let atributos = "";
  for (const atributo of Array.from(no.attributes)) {
    const nome = atributo.localName;
    if (nome === "class") {
      if (/\b(car-part|road-part)\b/.test(atributo.value)) atributos += ' data-parte="sim"';
      if (/\bhitbox\b/.test(atributo.value)) atributos += ' data-hitbox="sim"';
      continue;
    }
    if (!ATRIBUTOS.has(nome.toLowerCase()) || !VALOR_SEGURO.test(atributo.value)) continue;
    atributos += ` ${nome}="${escapar(atributo.value)}"`;
  }
  const filhos = Array.from(no.childNodes)
    .map((filho) => (filho.nodeType === 1 ? serializar(filho as Element) : filho.nodeType === 3 ? escapar(filho.textContent ?? "") : ""))
    .join("");
  return `<${tag}${atributos}>${filhos}</${tag}>`;
}

/** Devolve o SVG limpo, ou texto vazio se o dado não for um SVG válido. */
export function limparSvg(origem: string): string {
  if (typeof DOMParser === "undefined") return "";
  const documento = new DOMParser().parseFromString(origem, "image/svg+xml");
  const raiz = documento.documentElement;
  if (!raiz || raiz.localName.toLowerCase() !== "svg" || documento.getElementsByTagName("parsererror").length) return "";
  return serializar(raiz);
}
