// Los programas de la gráfica: el estudio (un cubo de luz que se pinta una vez) y la piedra (trazado de rayos
// contra los planos de la talla: refracción, reflexión interna total, absorción y un poco de dispersión).

export const VERT = `#version 300 es
in vec2 p; out vec2 v;
void main(){ v = p; gl_Position = vec4(p, 0., 1.); }`;

/** El estudio de fotografía donde vive la piedra. +z mira a la cámara, +y arriba. */
export const ESTUDIO = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform int uFace; uniform float uClaro;
vec3 dirOf(int f, vec2 p){
  if (f==0) return vec3( 1., -p.y, -p.x);
  if (f==1) return vec3(-1., -p.y,  p.x);
  if (f==2) return vec3( p.x,  1.,  p.y);
  if (f==3) return vec3( p.x, -1., -p.y);
  if (f==4) return vec3( p.x, -p.y,  1.);
  return vec3(-p.x, -p.y, -1.);
}
// un panel de luz: dirección por ángulo desde la cámara (t) y vuelta (f), medio tamaño, giro propio
float panel(vec3 d, float t, float f, vec2 s, float g, float borde){
  t = radians(t); f = radians(f);
  vec3 c = vec3(sin(t)*cos(f), sin(t)*sin(f), cos(t));
  float k = dot(d, c); if (k <= .05) return 0.;
  vec3 u = normalize(cross(abs(c.y) > .92 ? vec3(1,0,0) : vec3(0,1,0), c)); vec3 w = cross(c, u);
  vec2 q = vec2(dot(d,u), dot(d,w)) / k; float cg = cos(radians(g)), sg = sin(radians(g));
  q = vec2(q.x*cg + q.y*sg, -q.x*sg + q.y*cg);
  vec2 a = abs(q) - s;
  float m = (1. - smoothstep(-borde, borde, a.x)) * (1. - smoothstep(-borde, borde, a.y));
  return m * (.55 + .45 * q.y / s.y * .8 + .25);      // cada panel cae de luz: dentro de cada cara hay degradado
}
// bombilla: un cuadrado pequeño y girado; dentro de una cara plana se ve como un destello con filo
float foco(vec3 d, float t, float f, float a){ return clamp(panel(d, t, f, vec2(a), t*7. + f*3., .006) * 2., 0., 1.); }
void main(){
  vec3 d = normalize(dirOf(uFace, v));
  float l = mix(.006, .22, uClaro);
  l += mix(.05, .5, uClaro) * smoothstep(-.3, 1., d.y);
  // corona de paneles alrededor de quien mira: es la luz que devuelve el interior de la piedra
  l += 3.6 * panel(d, 34.,  98., vec2(.30,.17),  6., .02);
  l += 2.4 * panel(d, 30.,  28., vec2(.13,.24), 20., .02);
  l += 3.0 * panel(d, 33., 158., vec2(.12,.26),-14., .02);
  l += 1.5 * panel(d, 32., 222., vec2(.17,.13), 30., .02);
  l += 2.2 * panel(d, 36., 318., vec2(.14,.18),-24., .02);
  l += 0.9 * panel(d, 30., 272., vec2(.20,.10),  0., .02);
  l += 3.2 * panel(d, 58.,  62., vec2(.16,.34), 12., .03);
  l += 2.6 * panel(d, 60., 128., vec2(.22,.30),-18., .03);
  l += 1.4 * panel(d, 62., 190., vec2(.10,.42),  4., .03);
  l += 1.6 * panel(d, 60., 352., vec2(.08,.46), -4., .03);
  l += 1.2 * panel(d, 64., 250., vec2(.30,.10),  0., .03);
  l += 1.1 * panel(d, 64., 295., vec2(.24,.10), 10., .03);
  // techo y contraluz
  l += 1.7 * panel(d, 92.,  90., vec2(.80,.30),  0., .06);
  l += 2.4 * panel(d, 140., 75., vec2(.60,.16), 10., .04);
  l += 1.6 * panel(d, 150.,215., vec2(.20,.50), 30., .04);
  // por la mesa se ve lo que hay detrás y abajo: ahí van cinco ventanas estrechas, para que dentro haya luz y no un hueco oscuro
  l += 0.80 * panel(d, 141., 229., vec2(.10,.15), 20., .012);
  l += 1.25 * panel(d, 138., 258., vec2(.05,.20),-12., .012);
  l += 0.60 * panel(d, 144., 281., vec2(.09,.10),  8., .012);
  l += 1.10 * panel(d, 139., 307., vec2(.06,.20), 24., .012);
  l += 0.75 * panel(d, 137., 336., vec2(.09,.13),-16., .012);
  // bombillas: el centelleo. Van aparte (canal verde) porque solo se ven desde dentro: por fuera dejarían una mancha
  float b = 0.;
  b += 34. * foco(d, 22., 118., .022);
  b += 30. * foco(d, 24.,  52., .026);
  b += 30. * foco(d, 41., 350., .030);
  b += 26. * foco(d, 44., 196., .028);
  b += 30. * foco(d, 47., 110., .030);
  b += 26. * foco(d, 26., 292., .024);
  b += 24. * foco(d, 52., 240., .030);
  b += 30. * foco(d, 74.,  40., .018);
  b += 26. * foco(d, 78., 145., .018);
  // quien mira tapa la luz de frente: sin esa sombra una piedra tallada se ve lavada
  float tapa = mix(1., .05, smoothstep(.940, .985, d.z));
  o = vec4(l*tapa, b*tapa, 0., 1.);
}`;

// Dónde sale un rayo que va por dentro. Las coronas se prueban por acimut (ver resumen() en talla.js).
// En el `taller` la piedra está a medio tallar: cada cara tiene su propia distancia y aún queda piel en bruto.
const dentro = (taller) => `
uniform vec4 S0, C0; uniform vec2 S1, C1, S2, C2, uMC;
uniform vec2 E0[13]; uniform vec2 E1[13]; uniform vec2 E2[26];
${taller ? `uniform vec4 Q0[13]; uniform vec2 Q1[13]; uniform vec2 Q2[26]; uniform vec4 uBruto[16]; uniform int uNB;
bool gBruto;` : 'uniform vec4 D0; uniform vec2 D1, D2;'}
const float IOR = 1.77;
float fres(float c){ float r = (IOR-1.)/(IOR+1.); r *= r; float k = clamp(1.-c,0.,1.); float k2 = k*k; return r + (1.-r)*k2*k2*k; }
float sale(vec3 P, vec3 d, out vec3 m){
  float best = d.z > 0. ? (uMC.x - P.z) / max(d.z, 1e-6) : (uMC.y + P.z) / max(-d.z, 1e-6);
  m = vec3(0., 0., d.z > 0. ? 1. : -1.);
  int g = -1, bj = 0; vec4 bt = vec4(0.);
  vec4 a = ${taller ? '- C0*P.z' : 'D0 - C0*P.z'}, b = C0*d.z;
  for (int j=0;j<13;j++){
    vec2 e = E0[j]; vec4 k = b + S0*dot(d.xy,e), t = (${taller ? 'Q0[j] + ' : ''}a - S0*dot(P.xy,e)) / k;
    t = mix(vec4(1e5), t, greaterThan(k, vec4(1e-5)));
    float q = min(min(t.x,t.y), min(t.z,t.w));
    if (q < best) { best = q; g = 0; bj = j; bt = t; }
  }
  vec4 a2 = ${taller ? '- vec4(C1, C2)*P.z' : 'vec4(D1 - C1*P.z, D2 - C2*P.z)'}, b2 = vec4(C1, C2)*d.z;
  for (int j=0;j<13;j++){
    vec2 e = E1[j]; vec2 k = b2.xy + S1*dot(d.xy,e), t = (${taller ? 'Q1[j] + ' : ''}a2.xy - S1*dot(P.xy,e)) / k;
    t = mix(vec2(1e5), t, greaterThan(k, vec2(1e-5)));
    float q = min(t.x,t.y);
    if (q < best) { best = q; g = 1; bj = j; bt.xy = t; }
  }
  for (int j=0;j<26;j++){
    vec2 e = E2[j]; vec2 k = b2.zw + S2*dot(d.xy,e), t = (${taller ? 'Q2[j] + ' : ''}a2.zw - S2*dot(P.xy,e)) / k;
    t = mix(vec2(1e5), t, greaterThan(k, vec2(1e-5)));
    float q = min(t.x,t.y);
    if (q < best) { best = q; g = 2; bj = j; bt.xy = t; }
  }
  if (g == 0) { vec4 w = vec4(equal(bt, vec4(best))); w /= max(dot(w, vec4(1.)), 1.); m = vec3(E0[bj]*dot(S0,w), dot(C0,w)); }
  else if (g == 1) m = bt.x == best ? vec3(E1[bj]*S1.x, C1.x) : vec3(E1[bj]*S1.y, C1.y);
  else if (g == 2) m = bt.x == best ? vec3(E2[bj]*S2.x, C2.x) : vec3(E2[bj]*S2.y, C2.y);
  ${taller ? `gBruto = false;
  for (int j=0;j<uNB;j++){
    vec4 q = uBruto[j]; float k = dot(d, q.xyz);
    if (k > 1e-5) { float t = (q.w - dot(P, q.xyz)) / k; if (t < best) { best = t; m = q.xyz; gBruto = true; } }
  }` : ''}
  return max(best, 0.);
}`;
const DENTRO = dentro(false);

/** Lo que se ve al mirar por un punto P de una cara tallada: el reflejo de fuera más la luz que sale de dentro. */
const mirada = (taller) => `
// el estudio en esa dirección: x los paneles, y las bombillas
vec2 est(vec3 d){ return textureLod(uEstudio, uGiro * d, 0.).rg; }
float luzEn(vec3 d){ vec2 e = est(d); return e.x + e.y; }
// dónde cae cada muestra dentro del píxel: una, dos o cuatro
const vec2 REJ[7] = vec2[7](vec2(0.), vec2(.25,-.25), vec2(-.25,.25), vec2(.125,.375), vec2(.375,-.125), vec2(-.125,-.375), vec2(-.375,.125));
${taller ? `// la piel en bruto no deja ver el estudio: recoge su luz y la reparte
const vec3 CLAVE = vec3(.474, .550, .688);
float mate(vec3 n){ vec3 w = uGiro * n; return .16 + .95*max(dot(w, CLAVE), 0.) + .22*max(w.y, 0.); }` : ''}
vec3 mira(vec3 P, vec3 n, vec3 sig, vec3 brasa){
  vec3 rd = normalize(P - uCam);
  float F = fres(-dot(rd, n));
  float fu = max(est(reflect(rd, n)).x - 1.7, 0.);
  vec3 col = vec3(F * fu*fu*uPiel);              // fuera solo se ven los paneles fuertes: sin velo gris
  vec3 T = vec3(1.-F), d = refract(rd, n, 1./IOR), m;
  float lejos = 0.;
  for (int r=0;r<uRebotes;r++){
    float t = sale(P, d, m);
    P += d*t; lejos += t; T *= exp(-sig*t);
    ${taller ? 'if (gBruto) { col += T * mate(m) * .9; T = vec3(0.); break; }' : ''}
    vec3 s = refract(d, -m, IOR);
    float G = 1.;
    if (dot(s,s) > 0.) {
      G = fres(dot(s, m));
      vec3 lr = refract(d, -m, IOR - uDisp), lb = refract(d, -m, IOR + uDisp);
      col += T * (1.-G) * vec3(dot(lr,lr) > 0. ? luzEn(lr) : 0., luzEn(s), dot(lb,lb) > 0. ? luzEn(lb) : 0.);
    }
    T *= G; d = reflect(d, -m);
  }
  col += T * .12;                                // lo que sigue rebotando
  return col + brasa * (1. - exp(-lejos * .55)); // luz propia: el cromo del rubí se enciende de verdad
}`;

/** La piedra: se dibujan sus caras y cada píxel sigue la luz hacia dentro.
 *  Estado por cara (textura de N×2): fila 0 = color (0 rubí, 1 zafiro), encendido, vuelo (0 en la piedra, 1 en su casilla), azar
 *                                    fila 1 = casilla: centro x, y en pantalla (de -1 a 1), medio ancho, medio alto */
export const CARAS_V = `#version 300 es
precision highp float; precision highp sampler2D;
in vec3 aPos, aNor; in float aCara, aCen, aH; in vec2 aSitio;
uniform sampler2D uEstado;
uniform mat3 uGiro; uniform vec3 uCam;      // cámara en el espacio de la piedra
uniform vec4 uCuadro;                       // centro x, y y escala x, y: de la piedra a la pantalla
uniform float uD;                           // distancia de la cámara
out vec3 vPos, vNor; out float vCen, vH; flat out vec4 vE; flat out float vFrente;
void main(){
  int i = int(aCara + .5);
  vE = texelFetch(uEstado, ivec2(i,0), 0);
  vPos = aPos; vNor = aNor; vCen = aCen; vH = aH;
  vec3 w = uGiro * aPos; vec3 nw = uGiro * aNor;
  float pz = uD - w.z;
  vec2 s = w.xy * (uD / pz);                // perspectiva: en z = 0 una unidad es el radio de la cintura
  vFrente = dot(aNor, uCam - aPos);
  float z = w.z;
  vec2 c = uCuadro.xy + s * uCuadro.zw;
  float v = vE.z;
  if (v > 0.) {
    vec4 q = texelFetch(uEstado, ivec2(i,1), 0);
    vec2 dst = q.xy + aSitio * q.zw;
    // arco: primero se separa de la piedra siguiendo su normal, luego cae en su sitio
    float k = v*v*(3.-2.*v);
    float sube = sin(3.14159*v);
    vec2 fuera = nw.xy * sube * (.35 + .5*vE.w) * uCuadro.zw;
    fuera *= vec2(1. - .7*k, fuera.y < 0. ? 1. - k : 1. - .7*k); // corrigen pronto: ninguna pisa el texto ni los rótulos
    c = mix(c, dst, k) + fuera;
    z = mix(z, -2. + float(i)*.001, k) + sube*1.2;
  }
  gl_Position = vec4(c, clamp(-z*.2, -.99, .99), 1.);
}`;

/** uMuestras (1, 2 o 4 por píxel) y uRebotes deciden cuánto se gasta: los elige historia.js según la tarjeta. */
export const CARAS_F = `#version 300 es
precision highp float; precision highp int;
in vec3 vPos, vNor; in float vCen, vH; flat in vec4 vE; flat in float vFrente; out vec4 o;
uniform samplerCube uEstudio; uniform mat3 uGiro; uniform vec3 uCam;
uniform vec3 uRubi, uZafiro, uBrasaR, uBrasaZ, uFichaR, uFichaZ;
uniform float uExp, uDisp, uArista, uPiel; uniform int uMuestras, uRebotes;
${DENTRO}
${mirada(false)}
void main(){
  float ar = (1. - vCen) ;                       // 0 en el centro de la cara, 1 en el borde
  float az = vE.x <= 0. ? 0. : (vE.x >= 1. ? 1. : step(ar, vE.x));   // el azul se abre desde el centro
  vec3 sig = mix(uRubi, uZafiro, az), brasa = mix(uBrasaR, uBrasaZ, az), ficha = mix(uFichaR, uFichaZ, az);
  float plano = smoothstep(.45, .95, vE.z);
  if (plano >= 1.) { o = vec4(ficha, 1.); return; }
  vec3 n = normalize(vNor), dx = dFdx(vPos), dy = dFdy(vPos), col = vec3(0.);
  if (vFrente < 0.) {                            // una cara de atrás que ya se ha soltado: cristal visto por dentro
    vec3 l = vec3(luzEn(reflect(normalize(vPos - uCam), -n)));
    col = brasa*1.2 + ficha*.35*min(l, 1.5) + .03*l;
    col = 1. - exp(-col * uExp);
  } else {
    int b = uMuestras == 1 ? 0 : (uMuestras == 2 ? 1 : 3);
    for (int k=0;k<uMuestras;k++){
      vec2 q = REJ[b+k];
      vec3 c = mira(vPos + dx*q.x + dy*q.y, n, sig, brasa);
      col += 1. - exp(-c * uExp);                // cada muestra se revela por separado: bordes limpios
    }
    col /= float(uMuestras);
  }
  float px = vCen * vH, w = fwidth(px) + 1e-6;   // distancia al borde de la cara
  vec3 hilo = mix(vec3(1.,.55,.62), vec3(.55,.7,1.), az);
  col += uArista * (1. - smoothstep(.2, 1.1, px/w)) * hilo;
  col += vE.y * hilo * (.18 + .8*exp(-px*16.));
  col = pow(min(col, 1.), vec3(1./2.2));
  o = vec4(mix(col, ficha, plano), 1.);
}`;

/** La piedra a medio tallar. Aquí no hay malla: cada píxel busca qué plano toca primero, así que basta con mover los planos
 *  para que las caras aparezcan y crezcan. Lo que todavía no se ha cortado es piel de cristal en bruto, mate y con estrías.
 *  Cara de cada grupo (ver planos() en talla.js): arriba1 39-j, arriba3 13-j, abajo1 92+j, abajo3 118+j · arriba2 26-j, abajo2 105+j ·
 *  arriba0 65-j, abajo0 66+j · mesa 0, culata 131. */
export const TALLER = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 v; out vec4 o;
uniform samplerCube uEstudio; uniform sampler2D uEstado; uniform int uFila; uniform mediump sampler3D uRuido;
uniform mat3 uGiro; uniform vec3 uCam;
uniform vec3 uRubi, uZafiro, uBrasaR, uBrasaZ, uFichaR, uFichaZ;
uniform float uExp, uDisp, uArista, uPiel, uD, uLado, uPx, uTinte; uniform int uMuestras, uRebotes;
${dentro(true)}
${mirada(true)}
// el primer plano que toca un rayo que viene de fuera. cara: -1 en bruto, -2 no toca
float entra(vec3 P, vec3 d, out vec3 n, out int cara){
  float best = -1e5, sal = 1e5; int g = -1, bj = 0; vec4 bt = vec4(0.);
  if (d.z < 0.) { best = (uMC.x - P.z) / d.z; sal = (uMC.y + P.z) / -d.z; } else { best = (uMC.y + P.z) / -d.z; sal = (uMC.x - P.z) / d.z; }
  n = vec3(0., 0., d.z < 0. ? 1. : -1.); cara = d.z < 0. ? 0 : 131;
  vec4 a = C0*P.z, b = C0*d.z;
  for (int j=0;j<13;j++){
    vec2 e = E0[j]; vec4 k = b + S0*dot(d.xy,e), t = (Q0[j] - a - S0*dot(P.xy,e)) / k;
    vec4 te = mix(vec4(-1e5), t, lessThan(k, vec4(-1e-5))), ts = mix(vec4(1e5), t, greaterThan(k, vec4(1e-5)));
    sal = min(sal, min(min(ts.x,ts.y), min(ts.z,ts.w)));
    float q = max(max(te.x,te.y), max(te.z,te.w));
    if (q > best) { best = q; g = 0; bj = j; bt = te; }
  }
  vec4 a2 = vec4(C1, C2)*P.z, b2 = vec4(C1, C2)*d.z;
  for (int j=0;j<13;j++){
    vec2 e = E1[j]; vec2 k = b2.xy + S1*dot(d.xy,e), t = (Q1[j] - a2.xy - S1*dot(P.xy,e)) / k;
    vec2 te = mix(vec2(-1e5), t, lessThan(k, vec2(-1e-5))), ts = mix(vec2(1e5), t, greaterThan(k, vec2(1e-5)));
    sal = min(sal, min(ts.x,ts.y));
    float q = max(te.x,te.y);
    if (q > best) { best = q; g = 1; bj = j; bt.xy = te; }
  }
  for (int j=0;j<26;j++){
    vec2 e = E2[j]; vec2 k = b2.zw + S2*dot(d.xy,e), t = (Q2[j] - a2.zw - S2*dot(P.xy,e)) / k;
    vec2 te = mix(vec2(-1e5), t, lessThan(k, vec2(-1e-5))), ts = mix(vec2(1e5), t, greaterThan(k, vec2(1e-5)));
    sal = min(sal, min(ts.x,ts.y));
    float q = max(te.x,te.y);
    if (q > best) { best = q; g = 2; bj = j; bt.xy = te; }
  }
  for (int j=0;j<uNB;j++){
    vec4 q = uBruto[j]; float k = dot(d, q.xyz), t = (q.w - dot(P, q.xyz)) / k;
    if (k < -1e-5) { if (t > best) { best = t; g = 3; bj = j; } }
    else if (k > 1e-5) sal = min(sal, t);
  }
  if (best >= sal) { cara = -2; return 0.; }
  if (g == 0) {
    int q = bt.x == best ? 0 : bt.y == best ? 1 : bt.z == best ? 2 : 3;
    n = vec3(E0[bj]*S0[q], C0[q]); cara = q == 0 ? 39-bj : q == 1 ? 13-bj : q == 2 ? 92+bj : 118+bj;
  } else if (g == 1) { bool x = bt.x == best; n = x ? vec3(E1[bj]*S1.x, C1.x) : vec3(E1[bj]*S1.y, C1.y); cara = x ? 26-bj : 105+bj; }
  else if (g == 2) { bool x = bt.x == best; n = x ? vec3(E2[bj]*S2.x, C2.x) : vec3(E2[bj]*S2.y, C2.y); cara = x ? 65-bj : 66+bj; }
  else if (g == 3) { n = uBruto[bj].xyz; cara = -1; }
  return best;
}
// a qué distancia está el borde de la cara: la del plano vecino más cercano, medida sobre la propia cara
float borde(vec3 P, vec3 n){
  float b = 1e5; vec4 z4 = C0*P.z, c4 = C0*n.z, z2 = vec4(C1, C2)*P.z, c2 = vec4(C1, C2)*n.z;
  for (int j=0;j<13;j++){
    vec2 e = E0[j], f = E1[j];
    vec4 c = c4 + S0*dot(n.xy,e), h = Q0[j] - z4 - S0*dot(P.xy,e);
    h = mix(h / sqrt(max(1. - c*c, 1e-5)), vec4(1e5), greaterThan(c, vec4(.99995)));
    vec2 k = c2.xy + S1*dot(n.xy,f), g = Q1[j] - z2.xy - S1*dot(P.xy,f);
    g = mix(g / sqrt(max(1. - k*k, 1e-5)), vec2(1e5), greaterThan(k, vec2(.99995)));
    b = min(b, min(min(min(h.x,h.y), min(h.z,h.w)), min(g.x,g.y)));
  }
  for (int j=0;j<26;j++){
    vec2 e = E2[j], k = c2.zw + S2*dot(n.xy,e), g = Q2[j] - z2.zw - S2*dot(P.xy,e);
    g = mix(g / sqrt(max(1. - k*k, 1e-5)), vec2(1e5), greaterThan(k, vec2(.99995)));
    b = min(b, min(g.x,g.y));
  }
  float s = sqrt(max(1. - n.z*n.z, 1e-5));
  if (n.z < .9999) b = min(b, (uMC.x - P.z)/s);
  if (n.z > -.9999) b = min(b, (uMC.y + P.z)/s);
  for (int j=0;j<uNB;j++){ vec4 q = uBruto[j]; float c = dot(q.xyz, n); if (c < .9999) b = min(b, (q.w - dot(P, q.xyz)) / sqrt(max(1. - c*c, 1e-5))); }
  return max(b, 0.);
}
// el grano de la piel del cristal sale de una textura de azar: cuatro valores por lectura
vec4 ru(vec3 x){ return textureLod(uRuido, x/32., 0.); }
const vec3 EJE = vec3(.0896, -.0498, .9947);   // el eje en que creció el cristal
// la piel en bruto: mate, con las estrías de crecimiento del corindón y el color asomando desde dentro
vec3 piel(vec3 P, vec3 n, float canto, vec3 sig, vec3 brasa, vec3 ficha){
  float al = dot(P, EJE), lado = 1. - abs(dot(n, EJE));
  float e1 = ru(vec3(al*13., 3.7, 1.3)).x - .5, e2 = ru(vec3(al*46., 9.1, 4.2 + dot(P.xy, vec2(1.6,.9)))).y - .5;
  vec4 g4 = ru(P*3.4), f4 = ru(P*17.);
  float gr = g4.w; vec3 g = g4.xyz - .5, f = f4.xyz - .5, h = ru(P*58.).xyz - .5;
  vec3 nb = normalize(n + EJE*(e1*.8 + e2*.7)*lado + g*.55 + f*.34 + h*.30);
  vec3 rd = normalize(P - uCam), tinte = ficha*ficha*ficha;
  float l = mate(nb), roto = f4.w, filo = 1. - smoothstep(0., .008 + .05*roto*roto, canto);
  vec3 col = tinte * l*l * (.20 + .22*gr);
  // lo que se adivina dentro: dos rayos torcidos por la piel
  float lejos = 0.;
  vec3 d = refract(rd, normalize(n + (nb - n)*.35), 1./IOR), m, Q = P, T = vec3(.5);
  for (int r=0;r<6;r++){
    float t = sale(Q, d, m); Q += d*t; lejos += t*.5; T *= exp(-sig*t*.95);
    vec3 s = refract(d, -m, IOR); float q = mate(m), G = dot(s,s) > 0. ? fres(dot(s,m)) : 1.;
    col += gBruto ? T * q*q * .62 : T * (1.-G) * min(luzEn(s), 4.) * .5;
    T *= G; d = reflect(d, -m);
    if (r == 2 || gBruto) {                                           // el segundo rayo sale más torcido
      if (r > 2) break;
      r = 2; Q = P; T = vec3(.5); d = refract(rd, normalize(n + (nb - n)*.9), 1./IOR);
    }
  }
  float br = max(dot(uGiro*reflect(rd, nb), CLAVE), 0.); br *= br; br *= br;
  col += br*br * .13 * vec3(1., .78, .85);                            // brillo de cera, no de espejo
  col += (tinte*.42 + .018) * filo * (.25 + l) * (.35 + gr);          // los cantos rotos dejan pasar más luz
  return col + brasa * (1. - exp(-lejos*.55));
}
void main(){
  int b = uMuestras == 1 ? 0 : (uMuestras == 2 ? 1 : 3);
  vec3 col = vec3(0.); float cubre = 0.;
  for (int k=0;k<uMuestras;k++){
    vec3 d = normalize(vec3(v*uLado + REJ[b+k]*uPx, -uD)) * uGiro, n; int cara;
    float t = entra(uCam, d, n, cara);
    if (cara == -2) continue;
    cubre += 1.;
    vec3 P = uCam + d*t; float px = borde(P, n);
    if (cara < 0) { col += 1. - exp(-piel(P, n, px, mix(uRubi,uZafiro,uTinte), mix(uBrasaR,uBrasaZ,uTinte), mix(uFichaR,uFichaZ,uTinte)) * uExp); continue; }
    vec4 e = texelFetch(uEstado, ivec2(cara, uFila), 0);
    float az = step(.5, e.x);
    vec3 hilo = mix(vec3(1.,.55,.62), vec3(.55,.7,1.), az);
    col += 1. - exp(-mira(P, n, mix(uRubi,uZafiro,az), mix(uBrasaR,uBrasaZ,az)) * uExp);
    col += uArista * (1. - smoothstep(.2, 1.1, px/uPx)) * hilo + e.y * hilo * (.18 + .8*exp(-px*16.));
  }
  if (cubre == 0.) discard;
  float al = cubre / float(uMuestras);
  o = vec4(pow(min(col/cubre, 1.), vec3(1./2.2)) * al, al);
}`;

/** Piezas planas de color: los trozos que saltan al tallar, los haces de luz y los avisos del laboratorio. */
export const PIEZAS_V = `#version 300 es
in vec2 aXY; in vec4 aTinte; out vec4 vC; void main(){ vC = aTinte; gl_Position = vec4(aXY, 0., 1.); }`;
export const PIEZAS_F = `#version 300 es
precision mediump float; in vec4 vC; out vec4 o; void main(){ o = vec4(vC.rgb*vC.a, vC.a); }`;

/** Con una sola muestra por píxel los filos salen dentados: se dibuja aparte y aquí se suavizan (FXAA) y se amplía si hace falta.
 *  uTras es lo claro que es lo que hay detrás: el borde de la piedra contra el papel también cuenta como filo. */
export const PULIDO = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uGema; uniform vec2 uParte; uniform float uTras;
vec4 T(vec2 t){ return textureLod(uGema, t, 0.); }
float L(vec4 c){ return dot(c.rgb, vec3(.299,.587,.114)) + (1.-c.a)*uTras; }
void main(){
  vec2 t = (v*.5+.5)*uParte, p = 1./vec2(textureSize(uGema,0));
  float a = L(T(t+p*vec2(-1.,-1.))), b = L(T(t+p*vec2(1.,-1.))), c = L(T(t+p*vec2(-1.,1.))), d = L(T(t+p)), m = L(T(t));
  float mn = min(m, min(min(a,b), min(c,d))), mx = max(m, max(max(a,b), max(c,d)));
  vec2 g = vec2((c+d)-(a+b), (a+c)-(b+d));
  g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a+b+c+d)*.03125, .0078)), -8., 8.) * p;
  vec4 A = .5*(T(t - g*.16667) + T(t + g*.16667));
  vec4 B = .5*A + .25*(T(t - g*.5) + T(t + g*.5));
  float l = L(B);
  o = l < mn || l > mx ? A : B;
}`;

// ---------------------------------------------------------------- la luz que la piedra tira sobre la página
// Cada vértice es un fotón: entra por una cara, rebota, sale y cae en el papel, que está detrás a distancia uFondo.
export const FOTONES = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec3 aPos, aNor; in float aCara;           // punto de entrada repartido por la superficie iluminada
uniform sampler2D uEstado; uniform int uFila;
uniform mat3 uGiro; uniform vec3 uLuz;        // hacia dónde viaja la luz, en el estudio
uniform float uFondo, uCampo, uPunto, uFuerza;
uniform vec3 uRubi, uZafiro;
out vec3 vL;
${DENTRO}
void main(){
  gl_PointSize = uPunto; vL = vec3(0.); gl_Position = vec4(9., 9., 9., 1.);
  vec3 d = transpose(uGiro) * uLuz, m;
  float k = -dot(d, aNor);
  if (k <= 0.) return;                        // esta cara está a la sombra
  vec4 e = texelFetch(uEstado, ivec2(int(aCara+.5),uFila), 0);
  if (e.z > .02) return;                      // esta cara se ha ido
  vec3 sig = mix(uRubi, uZafiro, step(.5, e.x)) * 1.5;
  vec3 P = aPos, T = vec3((1. - fres(k)) * k * uFuerza);
  d = refract(d, aNor, 1./IOR);
  for (int r=0;r<4;r++){
    float t = sale(P, d, m); P += d*t; T *= exp(-sig*t);
    vec3 s = refract(d, -m, IOR);
    if (dot(s,s) > 0.) {
      vec3 a = uGiro * P, b = uGiro * s;
      if (b.z < -.08) {                       // sale hacia el papel: cae ahí
        vL = T * (1. - fres(dot(s, m)));
        gl_Position = vec4((a.xy + b.xy * ((-uFondo - a.z) / b.z)) / uCampo, 0., 1.);
        return;
      }
      if (r > 1) return;
    }
    d = reflect(d, -m);
  }
}`;
export const FOTON = `#version 300 es
precision mediump float; in vec3 vL; out vec4 o;
void main(){ vec2 q = gl_PointCoord*2.-1.; float k = max(0., 1.-dot(q,q)); o = vec4(vL*k*k, 0.); }`;

/** La sombra: las caras de la piedra aplastadas contra el papel siguiendo la luz. */
export const SOMBRA_V = `#version 300 es
precision highp float; precision highp sampler2D; in vec3 aPos; in float aCara; uniform sampler2D uEstado; uniform int uFila;
uniform mat3 uGiro; uniform vec3 uLuz; uniform float uFondo, uCampo;
void main(){ vec3 a = uGiro * aPos; a += uLuz * ((-uFondo - a.z) / uLuz.z);
  float v = texelFetch(uEstado, ivec2(int(aCara+.5),uFila), 0).z;
  gl_Position = v > .02 ? vec4(9.,9.,9.,1.) : vec4(a.xy / uCampo, 0., 1.); }`;
export const SOMBRA_F = `#version 300 es
precision mediump float; out vec4 o; void main(){ o = vec4(0.,0.,0.,1.); }`;

/** Difumina la luz y la sombra en una textura pequeña: penumbra y resplandor sin escalones. */
export const NIEBLA = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uLuzTex; uniform float uBaja;
void main(){
  vec2 t = v*.5+.5; vec3 h = vec3(0.); float s = 0., wh = 0., ws = 0.;
  for (int i=0;i<40;i++){
    float k = float(i)+.5, r = sqrt(k/40.), a = k*2.39996; vec2 q = vec2(cos(a), sin(a))*r;
    float w = exp(-r*r*2.2);
    h += w*textureLod(uLuzTex, t + q*.17, 3.-uBaja).rgb; wh += w;
    s += w*textureLod(uLuzTex, t + q*.055, 2.-uBaja).a; ws += w;
  }
  o = vec4(h/wh, s/ws);
}`;

/** El papel: sombra (alfa) y luz (color), con alfa premultiplicado para que valga sobre cualquier fondo. */
export const PAPEL = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uLuzTex, uNiebla; uniform float uSombra, uBrillo, uHalo;
void main(){
  vec2 t = v*.5+.5;
  vec3 c = texture(uLuzTex, t).rgb;
  // cuatro lecturas repartidas suavizan la textura pequeña al ampliarla
  vec2 p = .75 / vec2(textureSize(uNiebla, 0));
  vec4 h = (texture(uNiebla, t+p*vec2(1.,.4)) + texture(uNiebla, t+p*vec2(-.4,1.)) + texture(uNiebla, t+p*vec2(-1.,-.4)) + texture(uNiebla, t+p*vec2(.4,-1.))) * .25;
  float borde = smoothstep(1., .75, max(abs(v.x), abs(v.y)));
  vec3 l = 1. - exp(-(c * uBrillo + h.rgb * uHalo));
  o = vec4(l, clamp(h.a, 0., 1.) * uSombra) * borde;
}`;
