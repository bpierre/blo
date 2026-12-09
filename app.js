function b0(u){let n=u.exports,e=n.memory.buffer,t=new Uint16Array(e,n.seed_ptr(),n.seed_capacity()),r=new Uint8Array(e,n.size_ptr(),32),o=new Uint8Array(e,n.image_ptr(),50),l=new DataView(e,n.image_ptr()+32,18),j=new Uint8Array(e,n.svg_ptr(),1536),O=new Uint8Array(e,n.uri_ptr(),2073),L=new TextDecoder,f=Uint8Array.prototype.toBase64,v=[],z=[],o0,D=0;function G(A){let s=new Uint16Array(3);return s[0]=l.getUint16(A,!0),s[1]=l.getUint16(A+2,!0),s[2]=l.getUint16(A+4,!0),s}function A0(A){A=A.toLowerCase();let s=A.length;if(s>t.length)throw RangeError(`Experimental blo Wasm seeds are limited to ${t.length} UTF-16 code units`);for(let i=0;i<s;i++)t[i]=A.charCodeAt(i);return s}function V(A,s,i){let h=A0(A);if(s!==o0||D===0){let M=String(s);if(M.length>r.length)throw RangeError("Size representation is too long");for(let S=0;S<M.length;S++)r[S]=M.charCodeAt(S);o0=s,D=M.length}return n.render(h,D,i)}return{blo:typeof f==="function"?function(s,i=64){let h=V(s,i,1),M=v[h]??(v[h]=j.subarray(0,h));return"data:image/svg+xml;base64,"+f.call(M)}:function(s,i=64){let h=V(s,i,2);return L.decode(z[h]??(z[h]=O.subarray(0,h)))},bloSvg(A,s=64){let i=V(A,s,1);return L.decode(v[i]??(v[i]=j.subarray(0,i)))},bloImage(A){return n.render(A0(A),0,0),[o.slice(0,32),[G(0),G(6),G(12)]]}}}var C=`\x00asm\x01\x00\x00\x00\x01\x1A\x05\`\x00\x01\`\x03\x01\`\x00\x00\`\x03\x00\`\x02\x00\x03\f\v\x00\x01\x02\x03\x04\x00\x00\x00\x00\x00\x02\x05\x03\x01\x00\x04\x06\b\x01\x01A\x04\v\x07Y\b\x06memory\x02\x00	image_ptr\x00\x00\x06render\x00\x01\rseed_capacity\x00\x05\bseed_ptr\x00\x06\bsize_ptr\x00\x07\x07svg_ptr\x00\b\x07uri_ptr\x00	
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
r6\x00\x00\f\x02\vA\x00A\x00\x10\x00\x00\vA\x1A \x01A\x10\x10\x00\x00\v \x03Aà\x00j$\x00 \x01\x0F\vA\x04A\x04\x10\x00\x00\v	\x00\x10\x00\x00\v	\x00\x10\x00\x00\v	\x00\x10\x00\x00\v\x06\x00A\x04\v\b\x00AÜ¤\x00\v\b\x00A¤\x00\v\b\x00Að\x00\v\b\x00Að\x00\v\x03\x00\x00\v\vù\x07\x01\x00A\x04\vð\x07<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="optimizeSpeed" width="" height="<path fill="hsl(%)" d="M0,0H8V8H0z"/>M0,0h1v1h-1zM7,0h1v1h-1zM1,0h1v1h-1zM6,0h1v1h-1zM2,0h1v1h-1zM5,0h1v1h-1zM3,0h1v1h-1zM4,0h1v1h-1zM0,1h1v1h-1zM7,1h1v1h-1zM1,1h1v1h-1zM6,1h1v1h-1zM2,1h1v1h-1zM5,1h1v1h-1zM3,1h1v1h-1zM4,1h1v1h-1zM0,2h1v1h-1zM7,2h1v1h-1zM1,2h1v1h-1zM6,2h1v1h-1zM2,2h1v1h-1zM5,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM0,3h1v1h-1zM7,3h1v1h-1zM1,3h1v1h-1zM6,3h1v1h-1zM2,3h1v1h-1zM5,3h1v1h-1zM3,3h1v1h-1zM4,3h1v1h-1zM0,4h1v1h-1zM7,4h1v1h-1zM1,4h1v1h-1zM6,4h1v1h-1zM2,4h1v1h-1zM5,4h1v1h-1zM3,4h1v1h-1zM4,4h1v1h-1zM0,5h1v1h-1zM7,5h1v1h-1zM1,5h1v1h-1zM6,5h1v1h-1zM2,5h1v1h-1zM5,5h1v1h-1zM3,5h1v1h-1zM4,5h1v1h-1zM0,6h1v1h-1zM7,6h1v1h-1zM1,6h1v1h-1zM6,6h1v1h-1zM2,6h1v1h-1zM5,6h1v1h-1zM3,6h1v1h-1zM4,6h1v1h-1zM0,7h1v1h-1zM7,7h1v1h-1zM1,7h1v1h-1zM6,7h1v1h-1zM2,7h1v1h-1zM5,7h1v1h-1zM3,7h1v1h-1zM4,7h1v1h-1z</svg>data:image/svg+xml;base64,ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`;var F;function S0(){if(F)return;let u=new Uint8Array(C.length);for(let e=0;e<C.length;e++)u[e]=C.charCodeAt(e);let n=new WebAssembly.Module(u);F=b0(new WebAssembly.Instance(n))}function i0(u){if(!F)S0();return F.bloImage(u)}function K(u=1831565813){let n=u>>>0||1831565813;return(e)=>Array.from({length:e},()=>{let t="";for(let r=0;r<5;r++)n^=n<<13,n^=n>>>17,n^=n<<5,t+=(n>>>0).toString(16).padStart(8,"0");return`0x${t}`})}var w=1e6;function a0(u){if(u<60)return u.toFixed(2)+"s";let n=Math.round(u);return Math.floor(n/60)+"m "+n%60+"s"}function b(u,n,e=document){let t=e.querySelector(u);if(!(t instanceof n))throw Error(`Missing ${u}`);return t}function e0(u,n){let e=u.getContext("2d",n);if(!e)throw Error("Canvas 2D is not available");return e}var Q=K(crypto.getRandomValues(new Uint32Array(1))[0]),m=[],l0=b("#example-address",HTMLSpanElement);l0.title=l0.textContent??"";var E=["npm","pnpm","bun"],H=b("#manager",HTMLButtonElement);function C0(){let u=(E.indexOf(H.textContent??"")+1)%E.length,n=E[u],e=E[(u+1)%E.length];H.textContent=n,H.title="Switch to "+e,b("#install-verb",HTMLSpanElement).textContent=n==="npm"?"install":"add",b("#copy-install use",SVGUseElement).setAttribute("href","#copy-glyph")}H.addEventListener("click",C0);var c0=new WeakMap;async function F0(u){let n=b("code",HTMLElement,u.parentElement??document);await navigator.clipboard.writeText(n.textContent??"");let e=b("use",SVGUseElement,u);clearTimeout(c0.get(u)),e.setAttribute("href","#copied-glyph"),c0.set(u,setTimeout(()=>e.setAttribute("href","#copy-glyph"),800))}for(let u of document.querySelectorAll(".usage .copy"))if(u instanceof HTMLButtonElement)u.addEventListener("click",()=>F0(u));b(".usage-example",HTMLElement).addEventListener("copy",(u)=>{u.preventDefault();let n=String(getSelection()).replace(/\s*\n\s*/g,"").replace('from "blo"',`from "blo"
`).trim();u.clipboardData?.setData("text/plain",n)});var c=b("#wall",HTMLCanvasElement),X=e0(c,{alpha:!1}),a=0,g=matchMedia("(prefers-reduced-motion: reduce)"),R0=getComputedStyle(c).getPropertyValue("--wall-veil");function d0(u,n,e,t){let[r,o]=i0(n);for(let[l,[j,O,L]]of o.entries()){if(u.fillStyle=`hsl(${j} ${O}% ${L}%)`,l===0){u.fillRect(e,t,8,8);continue}for(let f=0;f<r.length;f++){if(r[f]!==l)continue;let v=f%4,z=Math.floor(f/4);u.fillRect(e+v,t+z,1,1),u.fillRect(e+7-v,t+z,1,1)}}}function x(u,n){let e=n%a*8,t=Math.floor(n/a)*8;if(m[n]=u,d0(X,u,e,t),n!==d&&!p.has(n))X.fillStyle=R0,X.fillRect(e,t,8,8)}var R=60;function p0(){let u=Math.ceil(innerWidth/R),n=Math.ceil(innerHeight/R);if(u===a&&n*8===c.height&&c.style.width===u*R+"px")return;if(a=u,m.length<a*n)m.push(...Q(a*n-m.length));m.length=a*n,c.width=a*8,c.height=n*8,c.style.width=a*R+"px",d=-1,p.clear(),m.forEach(x)}var H0=800,p=new Map,y,d=-1;function v0(u){if(u===d)return;let n=d;if(n>=0)p.set(n,performance.now()+H0);if(p.delete(u),d=u,u>=0)x(m[u],u);U()}function g0(u){let n=c.getBoundingClientRect(),e=Math.floor((u.clientX-n.left)*a/n.width),t=Math.floor((u.clientY-n.top)*(c.height/8)/n.height);v0(e>=0&&e<a&&t>=0&&t<c.height/8?t*a+e:-1)}var t0=b(".wall-background",HTMLDivElement);t0.addEventListener("pointerover",g0);t0.addEventListener("pointermove",g0);t0.addEventListener("pointerleave",()=>v0(-1));function j0(u){p.delete(u),x(m[u],u)}function k0(){y=void 0;let u=performance.now();if(d>=0)x(Q(1)[0],d);for(let[n,e]of p)if(u<e)x(Q(1)[0],n);else j0(n);U()}function U(){if(g.matches||document.hidden){if(y!==void 0)cancelAnimationFrame(y);y=void 0;for(let u of p.keys())j0(u)}else if(y===void 0&&(d>=0||p.size))y=requestAnimationFrame(k0)}var q0=new Intl.NumberFormat("en-US"),h0=60,_=b("#rows",HTMLOListElement),P=[..._.children].map((u)=>{if(!(u instanceof HTMLLIElement))throw Error("Unexpected chart row");let n=Number(u.dataset.duration);return{element:u,track:b(".track",HTMLDivElement,u),duration:n,count:b(".count",HTMLDivElement,u),lastCount:0,print:e0(b(".print",HTMLCanvasElement,u)),lastX:0,lastSample:-1}}),M0=Math.max(...P.map(({duration:u})=>u)),B=2,Z=0;function y0(){let u=Number(getComputedStyle(_).getPropertyValue("--columns"));if(u===Z)return;Z=u;for(let n of P){n.print.canvas.width=u*B,n.print.canvas.height=8*B;let e=n.lastSample;if(n.lastX=0,n.lastSample=-1,e>=0)z0(n,n.lastCount/w,e)}}function f0(u,n,e){let[t]=K(n+1)(1);u.print.setTransform(B,0,0,B,e,0),d0(u.print,t,0,0)}function z0(u,n,e){let t=Math.floor(n*(Z-8)*B);if(t===u.lastX&&e===u.lastSample)return;for(let r=u.lastX;r<t;r++)f0(u,r,r);f0(u,e,t),u.lastX=t,u.lastSample=e}y0();new ResizeObserver(y0).observe(_);function r0(u){let n=Math.floor(u*h0)/h0;for(let e of P){let t=Math.min(1,u/e.duration),r=Math.floor(t*w),o=q0.format(r)+(r===1?" icon in ":" icons in ")+a0(Math.min(u,e.duration));if(e.count.textContent!==o)e.count.textContent=o;if(r!==e.lastCount)e.element.classList.toggle("finished",r===w),e.lastCount=r;let l=t===1?1:n/e.duration,j=Math.floor(l*w);z0(e,t,j)}}var T=0,k,q=!1;function w0(){cancelAnimationFrame(T),k=void 0,r0(M0)}function W(){if(k===void 0)return;let u=(performance.now()-k)/1000;if(u>=M0){w0();return}if(r0(u),q&&!document.hidden)T=requestAnimationFrame(W)}function E0(){cancelAnimationFrame(T);for(let u of P)u.print.resetTransform(),u.print.clearRect(0,0,u.print.canvas.width,u.print.canvas.height),u.lastX=0,u.lastSample=-1;k=performance.now(),W()}var x0=b("#replay",HTMLButtonElement),I=!0,I0=new IntersectionObserver(([u])=>{if(q=u.isIntersecting,cancelAnimationFrame(T),!q||g.matches)return;if(I)I=!1,E0();else W()});function B0(){if(g.matches)I=!1,w0();x0.hidden=g.matches,U()}r0(0);B0();I0.observe(_);x0.addEventListener("click",()=>{I=!1,E0()});document.addEventListener("visibilitychange",()=>{if(cancelAnimationFrame(T),!document.hidden&&q)W()});p0();addEventListener("resize",p0);g.addEventListener("change",B0);document.addEventListener("visibilitychange",U);var U0=["0000","0001","0001","0111","0111","0001","0001","0000"],_0=0.35,N=e0(b(".plus canvas",HTMLCanvasElement)),u0=0;function P0(u,n,e){let t=n*Math.min(e,1-e),r=(o)=>{let l=(o+u/30)%12;return Math.round(255*(e-t*Math.max(-1,Math.min(l-3,9-l,1))))};return[r(0),r(8),r(4)]}function n0(u){let[n,e,t]=u.map((r)=>{let o=r/255;return o<=0.03928?o/12.92:((o+0.055)/1.055)**2.4});return 0.2126*n+0.7152*e+0.0722*t}function Y(u,n){let[e,t]=[n0(u),n0(n)].sort((r,o)=>o-r);return(e+0.05)/(t+0.05)}function J(){return P0(Math.random()*360,0.4+Math.random()*0.6,0.25+Math.random()*0.6)}function W0(){for(;;){let u=J(),n=J(),e=J();if(Y(n,u)>=3&&Y(e,n)>=1.5&&Y(e,u)>=1.5&&n0(u)<=0.5)return[u,n,e]}}function T0(){let u=W0();for(let[n,e]of U0.entries())for(let[t,r]of[...e].entries()){let o=r==="1"?1:Math.random()<_0?2:0;N.fillStyle=`rgb(${u[o].join(" ")})`,N.fillRect(t,n,1,1),N.fillRect(7-t,n,1,1)}}var O0=24,m0=-1;function L0(u){let n=Math.floor(u*O0/1000);if(n!==m0)m0=n,T0();u0=requestAnimationFrame(L0)}function s0(){if(cancelAnimationFrame(u0),!g.matches&&!document.hidden)u0=requestAnimationFrame(L0)}T0();s0();g.addEventListener("change",s0);document.addEventListener("visibilitychange",s0);
