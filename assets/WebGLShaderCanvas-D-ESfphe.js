import{a as H,j as U}from"./motion-D9yXw-vm.js";import{W as Z,S as $,P as ee,G as oe,I as te,a as ne,V as ie,M as P,T as j,b as F,C as z,B as ae,c as O,d as re,A as se,e as ce,f as le}from"./three-BqWRGL4o.js";const de=`
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  // Classic 3D Simplex-inspired organic wave displacement
  float organicNoise(vec3 p) {
    float n = sin(p.x * 2.1 + uTime * 0.55) * cos(p.y * 2.3 - uTime * 0.42) * sin(p.z * 2.0 + uTime * 0.38);
    n += 0.45 * sin(p.x * 4.4 - uTime * 0.72 + p.z * 3.1);
    n += 0.22 * cos(p.y * 5.8 + uTime * 0.9 - p.x * 2.5);
    return n;
  }

  void main() {
    vec3 pos = position;
    float noiseVal = organicNoise(pos * 1.15 + vec3(uMouse.x * 0.4, uMouse.y * 0.4, uScroll * 1.4));
    float disp = noiseVal * 0.24;
    pos += normal * disp;

    vDisplacement = disp;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,me=`
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 3.3);

    // Base obsidian metallic tone
    vec3 obsidianBase = vec3(0.025, 0.025, 0.030);
    // Warm champagne gold rim reflection
    vec3 champagneGold = vec3(0.85, 0.72, 0.50);
    // Deep subtle glacial teal subsurface glint
    vec3 glacialMint = vec3(0.42, 0.89, 0.83);

    // Directional studio key light moving gently with cursor
    vec3 lightDir = normalize(vec3(1.5 + uMouse.x * 2.2, 1.8 - uMouse.y * 2.2, 2.5));
    float spec = pow(max(dot(reflect(-lightDir, normalize(vNormal)), viewDir), 0.0), 32.0);
    float diff = max(dot(normalize(vNormal), lightDir), 0.0) * 0.14;

    // Iridescent shimmer along peaks
    float peakMask = smoothstep(-0.15, 0.28, vDisplacement);
    vec3 rimMix = mix(champagneGold, glacialMint, 0.22 + 0.18 * sin(uTime * 0.5 + vWorldPos.y * 2.0));

    vec3 color = obsidianBase;
    color += champagneGold * diff * 0.4;
    color += rimMix * fresnel * 0.88;
    color += vec3(0.98, 0.92, 0.82) * spec * (0.4 + peakMask * 0.4);

    // Subtle elevation gold contour lines
    float contour = smoothstep(0.92, 0.98, abs(sin((vDisplacement * 26.0) + uTime * 0.35)));
    color += champagneGold * contour * 0.13;

    gl_FragColor = vec4(color, uOpacity);
  }
`,ve=()=>{const S=H.useRef(null);return H.useEffect(()=>{const c=S.current;if(!c)return;const b=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let t;try{t=new Z({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}const C=window.innerWidth,G=window.innerHeight;t.setSize(C,G),t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setClearColor(0,0),c.appendChild(t.domElement);const h=new $,l=new ee(42,C/G,.1,100);l.position.set(0,0,6.2);const a=new oe;h.add(a);const s={uTime:{value:0},uMouse:{value:new ie(0,0)},uScroll:{value:0},uOpacity:{value:.88}},T=new te(1.72,64),D=new ne({vertexShader:de,fragmentShader:me,uniforms:s,transparent:!0}),f=new P(T,D);a.add(f);const E=new j(2.45,.0045,16,160),g=new F({color:14203266,transparent:!0,opacity:.24}),d=new P(E,g);d.rotation.x=Math.PI*.38,d.rotation.y=Math.PI*.12,a.add(d);const W=new j(2.95,.0035,16,160),M=new F({color:7202004,transparent:!0,opacity:.14}),m=new P(W,M);m.rotation.x=-Math.PI*.28,m.rotation.z=Math.PI*.22,a.add(m);const x=420,u=new Float32Array(x*3),p=new Float32Array(x*3),V=new z("#d8b982"),X=new z("#f4f0e8"),Y=new z("#6de4d4");for(let e=0;e<x;e++){u[e*3]=(Math.random()-.5)*18,u[e*3+1]=(Math.random()-.5)*14,u[e*3+2]=(Math.random()-.5)*10-1.5;const i=Math.random(),r=i<.5?X:i<.85?V:Y;p[e*3]=r.r,p[e*3+1]=r.g,p[e*3+2]=r.b}const v=new ae;v.setAttribute("position",new O(u,3)),v.setAttribute("color",new O(p,3));const N=new re({size:.028,vertexColors:!0,transparent:!0,opacity:.55,blending:se,depthWrite:!1}),y=new ce(v,N);h.add(y);const w={x:0,y:0},o={x:0,y:0};let k=0,n=0;const A=e=>{w.x=e.clientX/window.innerWidth*2-1,w.y=e.clientY/window.innerHeight*2-1},B=()=>{const e=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);k=window.scrollY/e},I=()=>{const e=window.innerWidth,i=window.innerHeight;l.aspect=e/i,l.updateProjectionMatrix(),t.setSize(e,i)};window.addEventListener("mousemove",A,{passive:!0}),window.addEventListener("scroll",B,{passive:!0}),window.addEventListener("resize",I,{passive:!0});const _=()=>window.innerWidth>=1024?.35:0;let L=0;const q=new le,R=()=>{L=requestAnimationFrame(R);const e=q.getElapsedTime();o.x+=(w.x-o.x)*.045,o.y+=(w.y-o.y)*.045,n+=(k-n)*.06,b||(s.uTime.value=e),s.uMouse.value.set(o.x,o.y),s.uScroll.value=n;const i=Math.max(0,1-n*6.5),r=Math.max(0,(n-.82)/.18),J=.16+i*.72+r*.24;s.uOpacity.value=Math.min(.88,J),g.opacity=.06+i*.18+r*.08,M.opacity=.04+i*.11+r*.05;const K=_();a.position.x=K+Math.sin(n*Math.PI*2)*1.15-o.x*.22,a.position.y=-n*.55+o.y*.18,a.position.z=-n*2.4;const Q=.94-n*.2;a.scale.setScalar(Math.max(.65,Q)),b||(f.rotation.y=e*.14+o.x*.35,f.rotation.x=e*.08+o.y*.25,d.rotation.z=e*.11,m.rotation.y=-e*.09,y.rotation.y=e*.018+o.x*.06,y.rotation.x=n*.35+o.y*.04),t.render(h,l)};return R(),()=>{cancelAnimationFrame(L),window.removeEventListener("mousemove",A),window.removeEventListener("scroll",B),window.removeEventListener("resize",I),T.dispose(),D.dispose(),E.dispose(),g.dispose(),W.dispose(),M.dispose(),v.dispose(),N.dispose(),t.dispose(),t.domElement.parentNode===c&&c.removeChild(t.domElement)}},[]),U.jsx("div",{ref:S,"aria-hidden":"true",className:"fixed inset-0 z-0 pointer-events-none opacity-80"})};export{ve as default};
