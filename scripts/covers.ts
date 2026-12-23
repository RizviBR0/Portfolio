import { Resvg } from "@resvg/resvg-js";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { posts, coverPath } from "../src/data/blog.ts";

// Small screen prints built around the flower from the portfolio wordmark.
const palettes = [
  ["#ffce45", "#ff7124", "#fff199"],
  ["#b6c6ff", "#625aef", "#e1f1ff"],
  ["#ffb7d5", "#fa507c", "#fff0db"],
  ["#96e6c2", "#16b58c", "#edffbc"],
];
const mark = readFileSync("public/mark.svg", "utf8").match(/<g[\s\S]+<\/g>/)![0];
const face = (x: number, y: number, size: number, angle = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size / 64}) translate(-32 -32)" stroke="none">${mark}</g>`;
const spark = (x: number, y: number, size: number) =>
  `<path transform="translate(${x} ${y}) scale(${size / 20})" d="M0-28Q2-3 21 0Q2 3 0 28Q-2 3-21 0Q-2-3 0-28Z" fill="#fffced" stroke-width="2.8"/>`;
const wheel = `<circle r="26" fill="#131118"/><circle r="14" fill="#fffce9"/><circle r="6" fill="#7dd9ab"/>`;
const windowFrame = `<rect x="173" y="69" width="254" height="183" rx="15" fill="#141116" transform="translate(6 9)"/>
  <rect x="173" y="69" width="254" height="183" rx="15"/><path d="M173 99h254" />
  <path d="M192 84h1m11 0h1m11 0h1" stroke-width="6"/>`;
const arrow = `<path d="M0 0l12 79 18-23 24 29 14-12-24-29 27-9Z" fill="#fffcea"/>`;
const scenes: Record<string, string> = {
  ride: `<g transform="translate(-15 -5) rotate(-4 308 167)">
    <path d="M119 169h62m-96 19h111m-58 19h39m-27-63h75" fill="none"/>
    <path d="M189 221l-14-71 16-61q3-25 39-25h136q22 0 34 26l31 78-61 55Z" fill="#fff9dd"/>
    <path d="M177 150l13-67q5-23 35-23h138q21 0 33 23l-17 4H197l-14 63Z" fill="#17161e"/>
    <path d="M190 145l15-49h56v49Z" fill="#73e7c8"/><path d="M210 138l24-34m-9 34 22-31" stroke="#faffdc"/>
    <path d="M272 87v86m104-86 26 76M288 163l-2-48" fill="none"/>
    ${face(332,132,78,17)}
    <path d="M346 184q20-46 44-22l-12-16 12-4" fill="none" stroke-width="8"/>
    <path d="M176 147h96l6 38h92l21-38h40l25 40-19 10-39 28H188q-18 0-17-18Z" fill="#1bc888"/>
    <path d="M174 159h99m-98 41h192m69-43-7-10-27-60m-12-6 14-11h-23" fill="none"/>
    <path d="M433 154l24 15-13 14-16-23Z" fill="#fff9dd"/>
    <path d="M185 175h20m-20 9h15m102-24h20" fill="none"/>
    <g transform="translate(235 222)">${wheel}</g><g transform="translate(428 222)">${wheel}</g>
    <path d="M383 221q19-54 68-27l11 15q-42-19-66 15Z" fill="#1bc888"/>
    <path d="M154 251h338" />
  </g>`,
  plug: `${face(300,138,166,14)}
    <path d="M92 108C89 227 139 232 219 211M505 112q-1 123-124 97" fill="none" stroke-width="12"/>
    <g transform="translate(300 204) rotate(-10)">
      <path d="M-110-10h21v-17h54V27h-54V10h-21Z"/><path d="M-35-13h28v6h-28m0 14h28v6h-28" />
      <path d="M7-28h60l17 17h25v24H84L65 28H7Z" fill="#ffce48"/>
      <path d="M-16-39l-9-16m23 16 4-23m13 27 10-12" fill="none"/>
    </g>`,
  pen: `${face(281,140,164,-11)}
    <g transform="translate(191 244) rotate(-30)">
      <path d="M0 0l63-25H280q25 0 25 25t-25 25H63Z" fill="#ffda54"/>
      <path d="M0 0l63-25-9 16 7 10-9 9 11 15Z"/><path d="M0 0l23-9-1 17Z" fill="#131019"/>
      <path d="M61 1h181M241-25v50m11-50v50"/>
      <path d="M252-25h30q24 0 24 25t-24 25h-30Z" fill="#ff866c"/>
    </g><path d="M190 244q-51 22 56 8t91 3" fill="none"/>`,
  window: `<g transform="rotate(5 300 160)">${windowFrame}${face(269,175,120)}<path d="M351 134h46m-46 18h32m-32 18h46"/></g><g transform="translate(355 178)">${arrow}</g>`,
  spark: `${face(300,139,167)}<path d="M152 142h282l-28 91H182Z" fill="#faf4de"/><path d="M152 234h290v12H152Z"/>${spark(295,190,17)}${spark(422,97,24)}`,
  stack: `<path d="M159 203l141-52 141 52-141 55Z" fill="#ff989d"/><path d="M159 164l141-52 141 52-141 55Z" fill="#ffcf4c"/><path d="M159 125l141-52 141 52-141 55Z"/>${face(300,101,114,19)}`,
  headset: `${face(300,153,175,12)}<path d="M197 158C188 0 410 0 403 158" stroke-width="12" fill="none"/>
    <rect x="182" y="132" width="40" height="70" rx="19"/><rect x="378" y="132" width="40" height="70" rx="19"/>
    <path d="M399 199q0 44-78 39" fill="none" stroke-width="7"/><rect x="294" y="229" width="41" height="19" rx="9" fill="#ffda54"/>`,
  phone: `<g transform="rotate(-12 300 157)"><rect x="232" y="45" width="149" height="232" rx="22" fill="#101014"/><rect x="224" y="40" width="149" height="232" rx="22"/><path d="M279 56h40m-41 198h40" stroke-width="8"/>${face(298,151,124,22)}</g>
    <path d="M401 93q15 9 16 27m-8-47q26 11 30 49m-243 71q-15-10-16-30m6 52q-25-14-30-50" fill="none"/>`,
  swatch: `${face(263,134,141)}
    <g transform="translate(255 212)">${["#acbeff","#ff7649","#ffe545","#6ee5ad"].map((color,i)=>`
    <g transform="rotate(${-61 + i*23})"><rect x="-28" y="-28" width="206" height="56" rx="10"/><rect x="35" y="-18" width="130" height="36" rx="4" fill="${color}"/><path d="M82-18v36m42-36v36"/><circle r="7" fill="#101014"/></g>`).join("")}</g>`,
  folder: `<path d="M175 93h88l25 21h128v137H175Z" fill="#ffcf48"/>${face(314,125,149,16)}
    <path d="M175 251l31-97h244l-34 97Z"/><path d="M287 220l14-36-25 14m25-14 14 21" stroke-width="8" fill="none"/>`,
  book: `${face(300,115,130,10)}
    <path d="M155 123q60-8 145 43 71-50 145-43v106q-60-5-145 34-67-37-145-34Z" fill="#ffbf40"/>
    <path d="M168 103q66 0 132 50 65-50 132-50v111q-80 2-132 40-67-43-132-40Z"/>
    <path d="M300 153v99m-109-111q40 6 78 29m-78-4q40 6 78 29m139-49q-40 6-78 29m78-5q-40 6-78 29" fill="none"/>`,
  receipt: `${face(242,154,152,-10)}<g transform="translate(280 44) rotate(10)"><path d="M0 0h159v203l-19-12-22 12-20-12-19 12-20-12-20 12-19-12-20 12Z"/>
    <path d="M23 35h68m-68 29h43m45 0h23m-111 25h43m45 0h23m-111 24h43m45 0h23M19 138h121m-62 22h57"/></g>`,
  steps: `<path d="M132 249v-35h79v-38h83v-39h83V99h80v150Z" fill="#fffceb"/>${face(303,85,102,10)}
    <path d="M154 171q-9-66 63-76m-14-15 21 14-14 20M398 99V44l53 16-53 16" fill="none"/>`,
};

export function printCovers() {
  mkdirSync("public/blog-art", { recursive: true });
  for (const [index, post] of posts.entries()) {
    const [paper, ink, highlight] = palettes[index % palettes.length];
    if (!scenes[post.art]) throw Error("Missing cover for " + post.slug);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 600 315">
      <defs>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#180616" opacity=".24"/></pattern>
        <path id="blob" d="M-319-19C-323-158-191-119-98-175S40-131 111-123S313-138 328-30 254 129 161 138 65 208-61 151-320 142-319-19Z"/>
      </defs>
      <rect width="600" height="315" fill="${paper}"/>
      <g transform="translate(300 157) rotate(${index%2 ? -12:13})">
        <use href="#blob" fill="${ink}" opacity=".5" transform="scale(1.1)"/>
        <use href="#blob" fill="${paper}"/>
        <use href="#blob" fill="none" stroke="${highlight}" stroke-width="2" transform="scale(.93)"/>
        <use href="#blob" fill="none" stroke="${highlight}" transform="scale(.88)"/>
        <use href="#blob" fill="${ink}" transform="scale(.75)"/>
        <use href="#blob" fill="url(#dots)" transform="scale(.69)"/>
      </g>
      <g fill="#fffbed" stroke="#110e16" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        ${spark(122,87,17)}${spark(473,211,14)}${spark(489,94,9)}${scenes[post.art]}
      </g></svg>`;
    const path = "public" + coverPath(post);
    const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
    if (!existsSync(path) || !readFileSync(path).equals(png)) writeFileSync(path, png);
  }
}
