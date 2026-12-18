/* Lilies · the loom scene
   One WebGL canvas draws the fabric into the photograph of the loom. Everything is measured in the
   photograph's own pixels (1286 × 1714), so the fabric sits exactly where the woven cloth sat:
     fell (where weaving stops)           y = 610, cloth from x 395 to 1022
     cloth reaches the front beam          y = 1150, cloth from x 300 to 1135
     below the beam the cloth hangs down to the bottom of the frame.
   Between the fell and the beam the cloth is a plane seen in perspective: its foreshortening was measured
   from the thread spacing in the photo (0.63 at the fell, 0.84 at the beam), which a true projective map
   with a width ratio of 0.751 reproduces. Lengths along the cloth are in "cloth widths".
   The photo's own light on the cloth (shade.png) is applied to the new fabric, so it is lit like the loom. */
window.LoomScene = (() => {
  /* five swatches: Swatch 1 → 5 */
  const PW = 1286, PH = 1714;
  const Y0 = 610, Y1 = 1150, LA = 1.03, K = 0.751 - 1;          // plane: fell → beam, length LA, width ratio 0.751
  const HANG = 770;                                              // px per cloth width below the beam
  const XL0 = 391, XR0 = 1026, XL1 = 296, XR1 = 1139;           // a few px wider than the old cloth, to cover its fringe
  const edges = y => y < Y1 ? [XL0 + (XL1 - XL0) * (y - Y0) / (Y1 - Y0), XR0 + (XR1 - XR0) * (y - Y0) / (Y1 - Y0)]
                            : [XL1 - (y - Y1) * .02, XR1 + (y - Y1) * .012];
  const along = y => {                                           // distance from the fell along the cloth
    if (y < Y1) { const t = (y - Y0) / (Y1 - Y0); return LA * t / (1 + K - K * t); }
    return LA + (y - Y1) / HANG;
  };

  function start({ stage, section, onOpen, isOpen }) {
    const W = window.WEAVE, SW = W.swatches;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = stage.querySelector('.cloth'), plate = stage.querySelector('.plate');
    const capN = stage.querySelector('.cap .n'), capT = stage.querySelector('.cap .t');
    const ticks = stage.querySelector('.ticks'); ticks.innerHTML = SW.map(() => '<i></i>').join('');
    const tk = [...ticks.children];
    // cloth layout: swatch 1 was woven first, so it is the oldest (furthest from the fell)
    const LEN = SW.map(s => s.h / s.w);
    const B = [0]; LEN.forEach(l => B.push(B[B.length - 1] + l));
    const TOT = B[B.length - 1];

    // ---------- camera: how the photo fills the screen ----------
    let cam = { s: 1, ox: 0, oy: 0 }, vw = 0, vh = 0, dpr = 1, vis = 1;
    function layout() {
      vw = stage.clientWidth; vh = stage.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
      // wide screens get the same view as a phone: the whole loom, top to floor, with the cloth falling over the beam;
      // the loom sits right of centre and the paper-coloured space on the left carries the caption
      const wide = false;   // laptop keeps the original close framing
      let s, h, top, ox;
      if (wide) { s = vh / PH; h = PH; top = 0; ox = Math.round(vw * .6 - 717 * s); }
      else {
        s = Math.max(vw / PW, vh / PH); h = vh / s;
        top = Math.min(470, Math.max(0, 1330 - h), PH - h);      // keep the reed, the fell and the beam in view
        ox = vw / 2 - 717 * s; ox = Math.min(0, Math.max(vw - PW * s, ox));
      }
      stage.classList.toggle('wide', wide);
      stage.style.setProperty('--lw', Math.max(0, ox) + 'px');
      cam = { s, ox, oy: -top * s };
      plate.style.width = PW * s + 'px'; plate.style.height = PH * s + 'px';
      plate.style.transform = `translate(${cam.ox}px,${cam.oy}px)`;
      canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
      vis = along(Math.min(PH, top + h));                          // cloth length visible below the fell
      const travel = Math.max(0, (TOT - vis)) * vh * 1.15;          // about 1.15 screens of scroll per cloth width
      section.style.setProperty('--travel', travel + 'px');
      draw();
    }

    // ---------- scroll → where the cloth is ----------
    let fell = vis, target = vis, raf = 0, hover = -1;
    const progress = () => { const r = section.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / ((section.offsetHeight - innerHeight) || 1))); };
    const want = () => vis + progress() * (TOT - vis);
    function tick() {
      raf = 0; target = want();
      const d = target - fell;
      fell = RM || Math.abs(d) < 1e-4 ? target : fell + d * .2;      // a little inertia, like cloth under tension
      draw(); caption();
      if (fell !== target) raf = requestAnimationFrame(tick);
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener('scroll', kick, { passive: true });

    // ---------- screen point → swatch ----------
    function pick(cx, cy) {
      const r = canvas.getBoundingClientRect(); const x = (cx - r.left - cam.ox) / cam.s, y = (cy - r.top - cam.oy) / cam.s;
      if (y < Y0 || y > PH) return -1;
      const [l, rr] = edges(y), u = (x - l) / (rr - l); if (u < 0 || u > 1) return -1;
      const S = fell - along(y);
      for (let i = 0; i < SW.length; i++) if (S >= B[i] && S < B[i + 1]) return i;
      return -1;
    }
    let cur = -1;
    function caption() {
      const r = canvas.getBoundingClientRect();
      const i = pick(r.left + vw / 2, r.top + Math.min(vh * .62, (Y0 + 280 - 0) * cam.s + cam.oy));
      if (i < 0 || i === cur) return; cur = i; const s = SW[i];
      capN.textContent = `Swatch ${String(s.no).padStart(2, '0')} / ${String(SW.length).padStart(2, '0')}`;
      capT.textContent = s.spec ? s.name : '';
      tk.forEach((t, j) => t.classList.toggle('on', j <= i));
    }
    let down = null;
    canvas.addEventListener('pointerdown', e => down = [e.clientX, e.clientY, scrollY]);
    canvas.addEventListener('click', e => {
      if (down && (Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 10 || Math.abs(scrollY - down[2]) > 10)) return;
      const i = pick(e.clientX, e.clientY); if (i >= 0) onOpen(SW[i].no);
    });
    canvas.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const i = pick(e.clientX, e.clientY);
      canvas.classList.toggle('hot', i >= 0);
      if (i !== hover) { hover = i; draw(); }
    });
    canvas.addEventListener('pointerleave', () => { if (hover !== -1) { hover = -1; canvas.classList.remove('hot'); draw(); } });

    // ---------- WebGL ----------
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) { stage.querySelector('.nogl').style.display = 'block'; addEventListener('resize', layout); layout(); return; }
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const FS = `precision highp float;
      uniform vec2 uRes; uniform vec3 uCam; uniform float uFell, uDpr; uniform float uB[6]; uniform float uHover;
      uniform sampler2D t0,t1,t2,t3,t4,uShade; uniform vec3 uGain, uOff;
      const float Y0=${Y0}.0, Y1=${Y1}.0, LA=${LA}, K=${K}, HANG=${HANG}.0;
      vec4 sw(int i, vec2 c){ if(i==0)return texture2D(t0,c); if(i==1)return texture2D(t1,c); if(i==2)return texture2D(t2,c);
        if(i==3)return texture2D(t3,c); return texture2D(t4,c); }
      float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }
      void main(){
        vec2 fc=vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y)/uDpr;            // css px, y down
        vec2 P=(fc-uCam.yz)/uCam.x;                                          // photo px
        if(P.y<Y0){ gl_FragColor=vec4(0.); return; }
        float l, r, v;
        if(P.y<Y1){ float t=(P.y-Y0)/(Y1-Y0); l=mix(${XL0}.,${XL1}.,t); r=mix(${XR0}.,${XR1}.,t); v=LA*t/(1.+K-K*t); }
        else { l=${XL1}.-(P.y-Y1)*.02; r=${XR1}.+(P.y-Y1)*.012; v=LA+(P.y-Y1)/HANG; }
        float u=(P.x-l)/(r-l);
        float px=1.0/((r-l)*uCam.x);                                          // one screen px in u
        float th=floor(u*284.);                                              // 284 ends across the cloth
        float fy=Y0+3.0+6.0*hash(th)+2.0*hash(th+77.);                        // the fell, end by end
        float a=smoothstep(-px,px,u)*smoothstep(1.+px,1.-px,u)*smoothstep(fy-2.0,fy+7.0,P.y);
        if(a<=0.0){ gl_FragColor=vec4(0.); return; }
        float S=uFell-v; int idx=-1; float lo=0., hi=1.;
        for(int i=0;i<5;i++){ if(S>=uB[i] && S<uB[i+1]){ idx=i; lo=uB[i]; hi=uB[i+1]; } }
        if(idx<0){ gl_FragColor=vec4(0.); return; }
        vec2 tc=vec2(clamp(u,0.,1.), 1.0-(S-lo)/(hi-lo));                  // bottom of each photo = first woven
        vec3 c=sw(idx,tc).rgb;
        c=c*uGain+uOff;                                                       // the loom's colour of light
        float sh=texture2D(uShade, P/vec2(${PW}.,${PH}.)).r+0.5;               // the loom's light and shadow on the cloth
        c*=mix(1.0, sh, .8);
        float sel=smoothstep(0.,.012,u)*smoothstep(1.,.988,u); c*=.9+.1*sel;   // selvedges turn down slightly
        c*=1.0+.06*(1.0-smoothstep(Y0+6.0,Y0+30.0,P.y));
        if(float(idx)==uHover) c*=1.045;
        gl_FragColor=vec4(c*a, a);
      }`;
    const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    function tex(unit, img, mip) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); }
      else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    }
    let ready = false;
    function draw() {
      if (!ready) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U('uRes'), canvas.width, canvas.height); gl.uniform1f(U('uDpr'), canvas.width / vw);
      gl.uniform3f(U('uCam'), cam.s, cam.ox, cam.oy); gl.uniform1f(U('uFell'), fell); gl.uniform1f(U('uHover'), hover);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    // high-resolution textures for large or dense screens, lighter ones for phones
    const big = Math.max(screen.width, screen.height) * (devicePixelRatio || 1) > 1800 && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 2048;
    const load = src => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });
    Promise.all(SW.map(s => load(big ? s.cloth2048 : s.cloth1024)).concat([load('weave/shade.png')])).then(imgs => {
      imgs.slice(0, 5).forEach((im, i) => tex(i, im, true)); tex(5, imgs[5], false);
      ['t0', 't1', 't2', 't3', 't4'].forEach((n, i) => gl.uniform1i(U(n), i)); gl.uniform1i(U('uShade'), 5);
      gl.uniform1fv(U('uB[0]'), new Float32Array(B));
      const L = W.light || { gain: [1, 1, 1], off: [0, 0, 0] };
      gl.uniform3fv(U('uGain'), L.gain); gl.uniform3fv(U('uOff'), L.off);
      ready = true; fell = target = want(); draw(); caption(); canvas.classList.add('ready');
    }).catch(() => { stage.querySelector('.nogl').style.display = 'block'; });

    addEventListener('resize', layout);
    layout(); fell = target = want(); caption();
  }
  return { start };
})();
