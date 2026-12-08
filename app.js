function o0(u){let e=u.exports,n=e.memory.buffer,t=new Uint16Array(n,e.seed_ptr(),e.seed_capacity()),r=new Uint8Array(n,e.size_ptr(),32),s=new Uint8Array(n,e.image_ptr(),50),i=new DataView(n,e.image_ptr()+32,18),c=new Uint8Array(n,e.svg_ptr(),1536),O=new Uint8Array(n,e.uri_ptr(),2073),L=new TextDecoder,m=Uint8Array.prototype.toBase64,g=[],z=[],r0,W=0;function G(A){let o=new Uint16Array(3);return o[0]=i.getUint16(A,!0),o[1]=i.getUint16(A+2,!0),o[2]=i.getUint16(A+4,!0),o}function s0(A){A=A.toLowerCase();let o=A.length;if(o>t.length)throw RangeError(`Experimental blo Wasm seeds are limited to ${t.length} UTF-16 code units`);for(let a=0;a<o;a++)t[a]=A.charCodeAt(a);return o}function K(A,o,a){let f=s0(A);if(o!==r0||W===0){let M=String(o);if(M.length>r.length)throw RangeError("Size representation is too long");for(let S=0;S<M.length;S++)r[S]=M.charCodeAt(S);r0=o,W=M.length}return e.render(f,W,a)}return{blo:typeof m==="function"?function(o,a=64){let f=K(o,a,1),M=g[f]??(g[f]=c.subarray(0,f));return"data:image/svg+xml;base64,"+m.call(M)}:function(o,a=64){let f=K(o,a,2);return L.decode(z[f]??(z[f]=O.subarray(0,f)))},bloSvg(A,o=64){let a=K(A,o,1);return L.decode(g[a]??(g[a]=c.subarray(0,a)))},bloImage(A){return e.render(s0(A),0,0),[s.slice(0,32),[G(0),G(6),G(12)]]}}}var C=`\x00asm\x01\x00\x00\x00\x01\x1A\x05\`\x00\x01\`\x03\x01\`\x00\x00\`\x03\x00\`\x02\x00\x03\f\v\x00\x01\x02\x03\x04\x00\x00\x00\x00\x00\x02\x05\x03\x01\x00\x04\x06\b\x01\x01A\x04\v\x07Y\b\x06memory\x02\x00	image_ptr\x00\x00\x06render\x00\x01\rseed_capacity\x00\x05\bseed_ptr\x00\x06\bsize_ptr\x00\x07\x07svg_ptr\x00\b\x07uri_ptr\x00	
 \x1E\v\b\x00A©¤\x00\vÇ\x1D\x01\x18#\x00Aà\x00k"\x03$\x00\x02@\x02@\x02@\x02@ \x00A\x04K\r\x00 \x01A K\r\x00 \x02A\x03O\r\x00\x02@ \x00Aüÿ\x07q"\x04\r\x00A\x00!\x05A\x00!\x06A\x00!\x07A\x00!\b\f\x04\v\x02@ \x00A|j"	A\x02v"
\r\x00A\x00!\x07A\x00!\x06A\x00!\x05AÜ¤\x00!
A\x00!\b\f\x03\v 
A\x01jAþÿÿÿ\x07q!\vAÜ¤\x00!
A\x00!\x06A\x00!\x07A\x00!\x05A\x00!\b\x03@ \bA\x1Fl 
/\x01\x00jA\x1Fl 
A\bj/\x01\x00j!\b \x07A\x1Fl 
A\x06j/\x01\x00jA\x1Fl 
A\x0Ej/\x01\x00j!\x07 \x06A\x1Fl 
A\x04j/\x01\x00jA\x1Fl 
A\fj/\x01\x00j!\x06 \x05A\x1Fl 
A\x02j/\x01\x00jA\x1Fl 
A
j/\x01\x00j!\x05 
A\x10j!
 \vA~j"\v\r\x00\f\x02\v\v\x10\x00\x00\v 	A\x04q\r\x01\v \x07A\x1Fl 
/\x01\x06j!\x07 \x06A\x1Fl 
/\x01\x04j!\x06 \x05A\x1Fl 
/\x01\x02j!\x05 \bA\x1Fl 
/\x01\x00j!\b\v\x02@\x02@ \x00A\x01tA\x06q"
E\r\x00 \bA\x1Fl \x04A\x01tAÜ¤\x00j"\v/\x01\x00j!\b 
A\x02F\r\x00 \x05A\x1Fl \v/\x01\x02j!\x05 
A\x04F\r\x00 
A\x06G\r\x01 \x06A\x1Fl \v/\x01\x04j!\x06\v \x03B\x007\x03X \x03B\x007\x03P \x03B\x007\x03H \x03B\x007\x03@A\x00!\v \x06A\vt \x06s"
A\bu \x05A\vt \x05s"\x05A\bu \x07A\x13u \bA\vt \bs"\bA\bus \x07s \bs"\x00A\x13us \x05s \x00s"\x04A\x13us 
s \x04s"	A\vt 	s"
A\bu \x04A\vt \x04s"\bA\bu \x00A\vt \x00s"\x05A\bu \x07A\vt \x07s"\x07A\bu 	A\x13us \x07s 	s"\fA\x13us \x05s \fs"\rA\x13us \bs \rs"\x0EA\x13us 
s \x0Es"\x0FA\vt \x0Fs"
A\bu \x0EA\vt \x0Es"\x07A\bu \rA\vt \rs"\bA\bu \fA\vt \fs"\x05A\bu \x0FA\x13us \x05s \x0Fs"\x10A\x13us \bs \x10s"\x11A\x13us \x07s \x11s"\x12A\x13us 
s \x12s"\x13A\vt \x13s"
A\bu \x12A\vt \x12s"\x07A\bu \x11A\vt \x11s"\bA\bu \x10A\vt \x10s"\x05A\bu \x13A\x13us \x05s \x13s"\x14A\x13us \bs \x14s"\x15A\x13us \x07s \x15s"\x16A\x13us 
s \x16s"\x17!\x07 \x14A\vt \x14s"
A\bu \x17A\x13us 
s \x17s"\x18!\x05 \x15A\vt \x15s"
A\bu \x18A\x13us 
s \x18s"\x19!\x06 \x16A\vt \x16s"
A\bu \x19A\x13us 
s \x19s"\x1A!
\x03@ \x03AÀ\x00j \vj \x07A\vt \x07s"\x07A\bu 
A\x13us \x07s 
s"\bAÞé½\x03K \bA½Ó·ú\x06Kj:\x00\x00 \x05!\x07 \x06!\x05 
!\x06 \b!
 \vA\x01j"\vA G\r\x00\v \x03 \x03)\x03X7\x03  \x03 \x03)\x03P7\x03\x18 \x03 \x03)\x03H7\x03\x10 \x03 \x03)\x03@7\x03\b \x03 \x15­Bè\x02~B\x1F=\x014 \x03 \x00­Bè\x02~B\x1F=\x01. \x03 \x0F­Bè\x02~B\x1F=\x01( \x03 \x16­B<~B\x1F§A(j;\x016 \x03 \x04­B<~B\x1F§A(j;\x010 \x03 \x10­B<~B\x1F§A(j;\x01* \x03 \x18­ \x17­| \x19­| \x1A­|B\x19~B\x1F=\x018 \x03 \f­ 	­| \r­| \x0E­|B\x19~B\x1F=\x012 \x03 \x12­ \x11­| \x13­| \x14­|B\x19~B\x1F=\x01,\x02@\x02@\x02@ \x02E\r\x00Að\x00A\x00Aá\x00ü
\x00\x00\x02@ \x01E"
\r\x00AÑ\x00A¤\x00 \x01ü
\x00\x00\vA\x00!\b \x01A\x00/\x00é\x00;\x00Ù\x00 \x01A\x00)\x00á\x007\x00Ñ\x00\x02@ 
\r\x00 \x01AÛ\x00jA¤\x00 \x01ü
\x00\x00\v \x01 \x01j"
A¢ü\x00;\x00Û\x00 
Aë\x00j!\x01A\x00!\x05A\x00!
\x03@ \x03A\bj 
j"\vA\x01j-\x00\x00"\x07A\x02F 
A\x01j"\x06t \v-\x00\x00"\vA\x02F 
t \x05rr!\x05 \x07A\x01F \x06t \vA\x01F 
t \brr!\b 
A\x02j"
A G\r\x00\v \x01A\x02j!\vA\x00!\x01A !\x06\x03@ \vA\x10j!
\x02@\x02@\x02@\x02@ \vAñ\vO\r\x00 \vA\x00)\x00ó\x007\x00ø\x00 \vA\x00)\x00ë\x007\x00ð\x00\x02@\x02@ \x03A\bj \x06j"\x00/\x01\x00"\x07Aã\x00K\r\x00 \x07A	K\r\x01\f\x05\v \vA\x11j!\x04 \vAð\vF\r\x02 
 \x07Aä\x00nA0j:\x00ð\x00 \x04!
\v 
A\x01j!\v 
A\fO\r\x02 
 \x07A
nA
pA0r:\x00ð\x00 \v!
\f\x03\v \v 
A\f\x10\x00\x00\v 
 \x04A\f\x10\x00\x00\v 
 \vA\f\x10\x00\x00\v 
A\x01j!\x04\x02@ 
A\fI\r\x00 
 \x04A\f\x10\x00\x00\v 
 \x07A
pA0r:\x00ð\x00 
A\x02j!\v\x02@\x02@\x02@\x02@ 
Aÿ\vF\r\x00 
Añ\x00jA :\x00\x00\x02@\x02@ \x00/\x01\x02"\x07Aã\x00K\r\x00 \x07A	K\r\x01\f\x05\v 
A\x03j!\x04 
Aþ\vO\r\x02 \v \x07Aä\x00nA0j:\x00ð\x00 \x04!\v\v \vA\x01j!
 \vA\fO\r\x02 \v \x07A
nA
pA0r:\x00ð\x00 
!\v\f\x03\v \x04 \vA\f\x10\x00\x00\v \v \x04A\f\x10\x00\x00\v \v 
A\f\x10\x00\x00\v \vA\x01j!\x04\x02@ \vA\fI\r\x00 \v \x04A\f\x10\x00\x00\v \v \x07A
pA0r:\x00ð\x00 \vA\x03j!
\x02@\x02@\x02@\x02@ \vAþ\vO\r\x00 \vAñ\x00jA¥À\x00;\x00\x00\x02@\x02@ \x00/\x01\x04"\x07Aã\x00K\r\x00 \x07A	K\r\x01\f\x05\v \vA\x04j!\x00 \vAý\vF\r\x02 
 \x07Aä\x00nA0j:\x00ð\x00 \x00!
\v 
A\x01j!\v 
A\fO\r\x02 
 \x07A
nA
pA0r:\x00ð\x00 \v!
\f\x03\v \x04 
A\f\x10\x00\x00\v 
 \x00A\f\x10\x00\x00\v 
 \vA\f\x10\x00\x00\v 
A\x01j!\v\x02@ 
A\fI\r\x00 
 \vA\f\x10\x00\x00\v 
 \x07A
pA0r:\x00ð\x00 
A\bj!\x07\x02@\x02@\x02@\x02@\x02@ 
Aù\vO\r\x00 \vA\x00(\x00þ\x006\x00ó\x00 \vA\x00(\x00û\x006\x00ð\x00 \b!\v\x02@\x02@\x02@ \x01\x0E\x02\x00\x02\x01\v 
A\x13j!\v 
Aî\vO\r\x03 \x07A\x00(\x00\x006\x00÷\x00 \x07A\x00)\x00\x007\x00ð\x00 \v!\x07\f\x06\v \x05!\v\v \vE\r\x04 
A j!
\x03@ 
Ahj"\x07Aé\vO\r\x03 
Aè\x00j \vhA\x18l"\x07)\x00 \x007\x00\x00 
Aà\x00j \x07)\x00\x007\x00\x00 
AØ\x00j \x07)\x00\x007\x00\x00 
A\x18j!
 \vAj \vq"\vE\r\x04\f\x00\v\v \v \x07A\f\x10\x00\x00\v \x07 \vA\f\x10\x00\x00\v \x07 
A\f\x10\x00\x00\v 
Ahj!\x07\v \x07A\x03j!\v\x02@ \x07Aþ\vO\r\x00 \x01A\x01j!\x01 \x07A\x00-\x00\x00:\x00ò\x00 \x07A\x00/\x00\x00;\x00ð\x00 \x06A\x06j"\x06A2F\r\x03\f\x01\v\v \x07 \vA\f\x10\x00\x00\vA\x00 \x03)\x03 7\x00Á¤\x00A\x00 \x03)\x03\x187\x00¹¤\x00A\x00 \x03)\x03\x107\x00±¤\x00A\x00 \x03)\x03\b7\x00©¤\x00A\x00 \x03)\x03(7\x00É¤\x00A,!
 \x03A\bjA,j!\b\x02@\x02@A\x01\r\x00A\x00 \x03/\x014;\x00Ñ¤\x00A2!
\x02@ \bA\x02j"\x07\r\x00A2!\x01\f\x04\v \x03A\bjA2j!\v\f\x01\vA\x00 \x03/\x010;\x00Ñ¤\x00 \b!\v \x03A\bjA(jA\x02j"\x07\r\x00A2!
 \x03A\bjA2j!\v \b!\x07\vA\x00 \x07/\x01\x00;\x00Ó¤\x00\x02@\x02@ \x07A\x02j"\x07E\r\x00 \x07 \vG\r\x01\vA2!\x01 
A2F\r\x02 \x03A\bj 
j!\x07 \x03A\bj 
A\x06j"
j!\v\vA\x00 \x07/\x01\x00;\x00Õ¤\x00\x02@\x02@ \x07A\x02j"\x07E\r\x00 \x07 \vG\r\x01\vA2!\x01 
A2F\r\x02 \x03A\bj 
j!\x07 \x03A\bj 
A\x06j"
j!\v\vA\x00 \x07/\x01\x00;\x00×¤\x00\x02@\x02@ \x07A\x02j"\x07E\r\x00 \x07 \vG\r\x01\vA2!\x01 
A2F\r\x02 \x03A\bj 
j!\x07 \x03A\bj 
A\x06j"
j!\v\vA\x00 \x07/\x01\x00;\x00Ù¤\x00\x02@ \x07A\x02j"\x07E \x07 \vFrA\x01G\r\x00A2!\x01 
A2F\r\x02\vA2A4A2\x10\x00\x00\v \x07A	j!
\x02@ \x07Aø\vI\r\x00 \v 
A\f\x10\x00\x00\v \vA\x00/\x00\x00;\x00ô\x00 \vA\x00(\x00\x006\x00ð\x00\x02@ \x02A\x01G\r\x00 
!\x01\f\x01\vA\x00A\x00/\x00®\x00;\x00\x00A\x00A\x00)\x00¦\x007\x00\x00A\x00A\x00)\x00\x007\x00ø\x00A\x00A\x00)\x00\x007\x00ð\x00 
 
Aÿÿ\x03q"\bA\x03n"\vA\x03l"\x05k"\x04Aÿÿ\x03q"\x06A\x00G \vj"\vA\x02t"\x00A\x1Aj!\x01\x02@ \vAÿ\x03K\r\x00 
 \x06k!	 \x05 \bk \x07jA\x06j!\x07 \x00A|j!\x06Að\x00!
A\x00!\b\x02@\x03@ \b"\vA\x00j 
-\x00\x00"\bA\x04tA0q 
A\x01j-\x00\x00"\x05A\x04vr-\x00°\x00A\bt \bA\x02v-\x00°\x00r \x05A\x02tA<q 
A\x02j-\x00\x00"\bA\x06vr-\x00°\x00A\x10tr \bA?q-\x00°\x00A\x18tr6\x00\x00 \vA\x04j!\b \x07A\x03I\r\x01 
A\x03j!
 \x07A}j!\x07 \x06 \vG\r\x00\v\v \x06 \vF\r\x01\x02@ \x04Aÿÿ\x03q"\x07E\r\x00 	Að\x00j-\x00\x00!
A\x00!\v\x02@ \x07A\x01F\r\x00 	Añ\x00j-\x00\x00!\v\v 
A\x04tA0q \vA\x04vr-\x00°\x00!\x07 
A\x02v-\x00°\x00!\x05Aôé\x03!
\x02@ \x04Aÿÿ\x03qA\x02G\r\x00 \vA\x02tA<q-\x00°\x00A\x10tAè\x03r!
\v \bA\x00j \x07A\bt \x05r 
r6\x00\x00\f\x02\vA\x00A\x00\x10\x00\x00\vA\x1A \x01A\x10\x10\x00\x00\v \x03Aà\x00j$\x00 \x01\x0F\vA\x04A\x04\x10\x00\x00\v	\x00\x10\x00\x00\v	\x00\x10\x00\x00\v	\x00\x10\x00\x00\v\x06\x00A\x04\v\b\x00AÜ¤\x00\v\b\x00A¤\x00\v\b\x00Að\x00\v\b\x00Að\x00\v\x03\x00\x00\v\vù\x07\x01\x00A\x04\vð\x07<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="optimizeSpeed" width="" height="<path fill="hsl(%)" d="M0,0H8V8H0z"/>M0,0h1v1h-1zM7,0h1v1h-1zM1,0h1v1h-1zM6,0h1v1h-1zM2,0h1v1h-1zM5,0h1v1h-1zM3,0h1v1h-1zM4,0h1v1h-1zM0,1h1v1h-1zM7,1h1v1h-1zM1,1h1v1h-1zM6,1h1v1h-1zM2,1h1v1h-1zM5,1h1v1h-1zM3,1h1v1h-1zM4,1h1v1h-1zM0,2h1v1h-1zM7,2h1v1h-1zM1,2h1v1h-1zM6,2h1v1h-1zM2,2h1v1h-1zM5,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM0,3h1v1h-1zM7,3h1v1h-1zM1,3h1v1h-1zM6,3h1v1h-1zM2,3h1v1h-1zM5,3h1v1h-1zM3,3h1v1h-1zM4,3h1v1h-1zM0,4h1v1h-1zM7,4h1v1h-1zM1,4h1v1h-1zM6,4h1v1h-1zM2,4h1v1h-1zM5,4h1v1h-1zM3,4h1v1h-1zM4,4h1v1h-1zM0,5h1v1h-1zM7,5h1v1h-1zM1,5h1v1h-1zM6,5h1v1h-1zM2,5h1v1h-1zM5,5h1v1h-1zM3,5h1v1h-1zM4,5h1v1h-1zM0,6h1v1h-1zM7,6h1v1h-1zM1,6h1v1h-1zM6,6h1v1h-1zM2,6h1v1h-1zM5,6h1v1h-1zM3,6h1v1h-1zM4,6h1v1h-1zM0,7h1v1h-1zM7,7h1v1h-1zM1,7h1v1h-1zM6,7h1v1h-1zM2,7h1v1h-1zM5,7h1v1h-1zM3,7h1v1h-1zM4,7h1v1h-1z</svg>data:image/svg+xml;base64,ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`;var R;function L0(){if(R)return;let u=new Uint8Array(C.length);for(let n=0;n<C.length;n++)u[n]=C.charCodeAt(n);let e=new WebAssembly.Module(u);R=o0(new WebAssembly.Instance(e))}function i0(u){if(!R)L0();return R.bloImage(u)}function V(u=1831565813){let e=u>>>0||1831565813;return(n)=>Array.from({length:n},()=>{let t="";for(let r=0;r<5;r++)e^=e<<13,e^=e>>>17,e^=e<<5,t+=(e>>>0).toString(16).padStart(8,"0");return`0x${t}`})}var x=1e6;function A0(u){if(u<60)return u.toFixed(2)+"s";let e=Math.round(u);return Math.floor(e/60)+"m "+e%60+"s"}function b(u,e,n=document){let t=n.querySelector(u);if(!(t instanceof e))throw Error(`Missing ${u}`);return t}function U(u,e){let n=u.getContext("2d",e);if(!n)throw Error("Canvas 2D is not available");return n}var Q=V(crypto.getRandomValues(new Uint32Array(1))[0]),d=[],b0=b("#example-address",HTMLSpanElement);b0.title=b0.textContent??"";var E=["npm","pnpm","bun"],H=b("#manager",HTMLButtonElement);function S0(){let u=(E.indexOf(H.textContent??"")+1)%E.length,e=E[u],n=E[(u+1)%E.length];H.textContent=e,H.title="Switch to "+n,b("#install-verb",HTMLSpanElement).textContent=e==="npm"?"install":"add",b("#copy-install use",SVGUseElement).setAttribute("href","#copy-glyph")}H.addEventListener("click",S0);var a0=new WeakMap;async function C0(u){let e=b("code",HTMLElement,u.parentElement??document);await navigator.clipboard.writeText(e.textContent??"");let n=b("use",SVGUseElement,u);clearTimeout(a0.get(u)),n.setAttribute("href","#copied-glyph"),a0.set(u,setTimeout(()=>n.setAttribute("href","#copy-glyph"),800))}for(let u of document.querySelectorAll(".usage .copy"))if(u instanceof HTMLButtonElement)u.addEventListener("click",()=>C0(u));b(".usage-example",HTMLElement).addEventListener("copy",(u)=>{u.preventDefault();let e=String(getSelection()).replace(/\s*\n\s*/g,"").replace('from "blo"',`from "blo"
`).trim();u.clipboardData?.setData("text/plain",e)});var h=b("#wall",HTMLCanvasElement),X=U(h,{alpha:!1}),l=0,j=matchMedia("(prefers-reduced-motion: reduce)"),R0=getComputedStyle(h).getPropertyValue("--wall-veil");function m0(u,e,n,t){let[r,s]=i0(e);for(let[i,[c,O,L]]of s.entries()){if(u.fillStyle=`hsl(${c} ${O}% ${L}%)`,i===0){u.fillRect(n,t,8,8);continue}for(let m=0;m<r.length;m++){if(r[m]!==i)continue;let g=m%4,z=Math.floor(m/4);u.fillRect(n+g,t+z,1,1),u.fillRect(n+7-g,t+z,1,1)}}}function w(u,e){let n=e%l*8,t=Math.floor(e/l)*8;if(d[e]=u,m0(X,u,n,t),e!==p&&!v.has(e))X.fillStyle=R0,X.fillRect(n,t,8,8)}var F0=3;function d0(){let u=B[0].track.getBoundingClientRect().height*F0,e=Math.ceil(innerWidth/u),n=Math.ceil(innerHeight/u);if(e===l&&n*8===h.height&&h.style.width===e*u+"px")return;if(l=e,d.length<l*n)d.push(...Q(l*n-d.length));d.length=l*n,h.width=l*8,h.height=n*8,h.style.width=l*u+"px",p=-1,v.clear(),d.forEach(w)}var H0=800,v=new Map,y,p=-1;function p0(u){if(u===p)return;let e=p;if(e>=0)v.set(e,performance.now()+H0);if(v.delete(u),p=u,u>=0)w(d[u],u);_()}function v0(u){let e=h.getBoundingClientRect(),n=Math.floor((u.clientX-e.left)*l/e.width),t=Math.floor((u.clientY-e.top)*(h.height/8)/e.height);p0(n>=0&&n<l&&t>=0&&t<h.height/8?t*l+n:-1)}var e0=b(".wall-background",HTMLDivElement);e0.addEventListener("pointerover",v0);e0.addEventListener("pointermove",v0);e0.addEventListener("pointerleave",()=>p0(-1));function g0(u){v.delete(u),w(d[u],u)}function k0(){y=void 0;let u=performance.now();if(p>=0)w(Q(1)[0],p);for(let[e,n]of v)if(u<n)w(Q(1)[0],e);else g0(e);_()}function _(){if(j.matches||document.hidden){if(y!==void 0)cancelAnimationFrame(y);y=void 0;for(let u of v.keys())g0(u)}else if(y===void 0&&(p>=0||v.size))y=requestAnimationFrame(k0)}var q0=new Intl.NumberFormat("en-US"),l0=60,F=3,j0=b("#rows",HTMLOListElement),B=[...j0.children].map((u)=>{if(!(u instanceof HTMLLIElement))throw Error("Unexpected chart row");let e=Number(u.dataset.duration);return{element:u,track:b(".track",HTMLDivElement,u),duration:e,count:b(".count",HTMLDivElement,u),lastCount:0,score:b(".score",HTMLDivElement,u),print:U(b(".print",HTMLCanvasElement,u)),lastX:0,lastSample:-1}}),M0=Math.max(...B.map(({duration:u})=>u)),k=document.createElement("canvas");k.width=k.height=8;var P0=U(k,{alpha:!1});function c0(u,e){let{canvas:n}=u.print,t=Math.round(e.width*devicePixelRatio),r=Math.round(e.height*devicePixelRatio);if(!t||!r||n.width===t&&n.height===r)return;n.width=t,n.height=r,u.print.imageSmoothingEnabled=!1;let s=u.lastSample;if(u.lastX=0,u.lastSample=-1,s>=0)y0(u,u.lastCount/x,s)}for(let u of B){c0(u,u.track.getBoundingClientRect());let e=new ResizeObserver(([t])=>c0(u,t.contentRect)),n="devicePixelContentBoxSize"in ResizeObserverEntry.prototype?"device-pixel-content-box":"content-box";e.observe(u.track,{box:n})}function h0(u,e,n){let[t]=V(e+1)(1);m0(P0,t,0,0);let r=u.print.canvas.height;u.print.drawImage(k,n,0,r,r)}function y0(u,e,n){let{width:t,height:r}=u.print.canvas,s=t-r,i=e===1?s:Math.floor(e*s/F)*F;if(i===u.lastX&&n===u.lastSample)return;for(let c=u.lastX;c<i;c+=F)h0(u,c/F,c);h0(u,n,i),u.lastX=i,u.lastSample=n}function n0(u){let e=Math.floor(u*l0)/l0;for(let n of B){let t=Math.min(1,u/n.duration),r=Math.floor(t*x);if(r!==n.lastCount)n.count.textContent=q0.format(r)+(r===1?" icon":" icons"),n.element.classList.toggle("finished",r===x),n.lastCount=r;let s=A0(Math.min(u,n.duration));if(n.score.textContent!==s)n.score.textContent=s;let i=t===1?1:e/n.duration,c=Math.floor(i*x);y0(n,t,c)}}var T=0,q,P=!1;function z0(){cancelAnimationFrame(T),q=void 0,n0(M0)}function D(){if(q===void 0)return;let u=(performance.now()-q)/1000;if(u>=M0){z0();return}if(n0(u),P&&!document.hidden)T=requestAnimationFrame(D)}function x0(){cancelAnimationFrame(T);for(let u of B)u.print.clearRect(0,0,u.print.canvas.width,u.print.canvas.height),u.lastX=0,u.lastSample=-1;q=performance.now(),D()}var E0=b("#replay",HTMLButtonElement),I=!0,I0=new IntersectionObserver(([u])=>{if(P=u.isIntersecting,cancelAnimationFrame(T),!P||j.matches)return;if(I)I=!1,x0();else D()});function w0(){if(j.matches)I=!1,z0();E0.hidden=j.matches,_()}n0(0);w0();I0.observe(j0);E0.addEventListener("click",()=>{I=!1,x0()});document.addEventListener("visibilitychange",()=>{if(cancelAnimationFrame(T),!document.hidden&&P)D()});d0();addEventListener("resize",d0);j.addEventListener("change",w0);document.addEventListener("visibilitychange",_);var U0=["0000","0001","0001","0111","0111","0001","0001","0000"],_0=0.35,N=U(b(".plus canvas",HTMLCanvasElement)),Z=0;function D0(u,e,n){let t=e*Math.min(n,1-n),r=(s)=>{let i=(s+u/30)%12;return Math.round(255*(n-t*Math.max(-1,Math.min(i-3,9-i,1))))};return[r(0),r(8),r(4)]}function u0(u){let[e,n,t]=u.map((r)=>{let s=r/255;return s<=0.03928?s/12.92:((s+0.055)/1.055)**2.4});return 0.2126*e+0.7152*n+0.0722*t}function Y(u,e){let[n,t]=[u0(u),u0(e)].sort((r,s)=>s-r);return(n+0.05)/(t+0.05)}function J(){return D0(Math.random()*360,0.4+Math.random()*0.6,0.25+Math.random()*0.6)}function O0(){for(;;){let u=J(),e=J(),n=J();if(Y(e,u)>=3&&Y(n,e)>=1.5&&Y(n,u)>=1.5&&u0(u)<=0.5)return[u,e,n]}}function B0(){let u=O0();for(let[e,n]of U0.entries())for(let[t,r]of[...n].entries()){let s=r==="1"?1:Math.random()<_0?2:0;N.fillStyle=`rgb(${u[s].join(" ")})`,N.fillRect(t,e,1,1),N.fillRect(7-t,e,1,1)}}var W0=24,f0=-1;function T0(u){let e=Math.floor(u*W0/1000);if(e!==f0)f0=e,B0();Z=requestAnimationFrame(T0)}function t0(){if(cancelAnimationFrame(Z),!j.matches&&!document.hidden)Z=requestAnimationFrame(T0)}B0();t0();j.addEventListener("change",t0);document.addEventListener("visibilitychange",t0);
