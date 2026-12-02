/** CSS para dar color propio a un sólido del kit (cara, tapa y las 4 sombras). */
export const col = (n, c, s0, s1, s2, s3, borde) =>
  `.iso-solid.${n}>.iso-fill,.iso-solid.${n}>.iso-top{fill:${c}}.iso-solid.${n}>.iso-shade[data-shade="0"]{fill:${s0}}.iso-solid.${n}>.iso-shade[data-shade="1"]{fill:${s1}}.iso-solid.${n}>.iso-shade[data-shade="2"]{fill:${s2}}.iso-solid.${n}>.iso-shade[data-shade="3"]{fill:${s3}}${borde ? `.iso-solid.${n}>.iso-edge{stroke:${borde}}` : ""}`;
