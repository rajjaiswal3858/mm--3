// "Dynamic relief lamp" WebGL effect (ported from the original site).
// A height field is simulated in a ping-pong framebuffer: the pointer "raises" the surface (weighted
// by the brightness of a tiled stone texture), it spreads and decays every frame. A second pass
// renders the texture as a lit relief (normals from texture luminance + height field, fixed light
// plus a pointer light with soft shadowing), coloured between lowColor and highColor.

export type ReliefOptions = {
  radius: number; riseSpeed: number; decaySpeed: number; spread: number; simScale: number;
  lowColor: [number, number, number]; highColor: [number, number, number];
  backgroundColor: [number, number, number, number];
  reliefIntensity: number; parallax: number; baseAmbient: number; activeAmbient: number;
  diffuse: number; specular: number; shininess: number;
  textureBrightnessPower: number; textureBrightnessMin: number; textureBrightnessMax: number;
  minAlpha: number; mouseLightHeight: number; mouseLightRadius: number; mouseLightIntensity: number;
  shadowStrength: number; repeatX: number; repeatY: number; autoResize: boolean;
};

const VERT = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

const FRAG_UPDATE = `
      precision mediump float;
      varying vec2 v_uv;

      uniform sampler2D u_prev;
      uniform sampler2D u_tex;
      uniform vec2 u_simRes;
      uniform vec2 u_resolution;
      uniform vec2 u_imgRes;
      uniform vec2 u_repeat;
      uniform float u_scrollY;
      uniform vec2 u_mouse;
      uniform float u_radius;
      uniform float u_rise;
      uniform float u_decay;
      uniform float u_spread;
      uniform float u_texBrightnessPower;
      uniform float u_texBrightnessMin;
      uniform float u_texBrightnessMax;

      float H(vec2 uv) { return texture2D(u_prev, uv).r; }
      float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

      void main() {
        vec2 st = v_uv * u_simRes;
        float h = H(v_uv);

        vec2 texel = 1.0 / u_simRes;
        float hL = H(v_uv + vec2(-texel.x, 0.0));
        float hR = H(v_uv + vec2( texel.x, 0.0));
        float hU = H(v_uv + vec2(0.0, -texel.y));
        float hD = H(v_uv + vec2(0.0,  texel.y));
        float avg = (hL + hR + hU + hD) * 0.25;
        h = mix(h, avg, clamp(u_spread, 0.0, 1.0));

        h = max(h - u_decay, 0.0);

        float dist = distance(st, u_mouse);
        if (dist < u_radius) {
          vec2 screenPos = v_uv * u_resolution;
          float pageY = (u_resolution.y - screenPos.y) + u_scrollY;
          vec2 texUV = vec2(screenPos.x, pageY) / u_imgRes;
          texUV *= u_repeat;
          texUV = fract(texUV);

          vec3 texSample = texture2D(u_tex, texUV).rgb;
          float texBrightness = lum(texSample);
          texBrightness = pow(texBrightness, u_texBrightnessPower);

          float t = 1.0 - smoothstep(0.0, u_radius, dist);
          t = t * t * t;
          float texInfluence = mix(u_texBrightnessMin, u_texBrightnessMax, texBrightness);
          float riseAmount = u_rise * t * texInfluence;
          h = clamp(h + riseAmount, 0.0, 1.0);
        }

        gl_FragColor = vec4(h, 0.0, 0.0, 1.0);
      }
    `;

const FRAG_RENDER = `
      precision mediump float;
      varying vec2 v_uv;

      uniform sampler2D u_height;
      uniform sampler2D u_tex;

      uniform vec2  u_resolution;
      uniform vec2  u_simRes;
      uniform vec2  u_imgRes;
      uniform float u_scrollY;
      uniform vec2  u_repeat;

      uniform vec3  u_lowColor;
      uniform vec3  u_highColor;

      uniform float u_minAlpha;

      uniform float u_reliefIntensity;
      uniform float u_parallax;

      uniform float u_baseAmbient;
      uniform float u_activeAmbient;
      uniform float u_diffuse;
      uniform float u_specular;
      uniform float u_shininess;

      uniform vec2 u_mouse;
      uniform float u_mouseLightHeight;
      uniform float u_mouseLightRadius;
      uniform float u_mouseLightIntensity;
      uniform float u_shadowStrength;

      uniform int u_hasImage;

      float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

      vec3 calcNormal(vec2 uv, vec2 res, float intensity, float centerLum) {
        vec2 texel = 1.0 / res;
        float cx = lum(texture2D(u_tex, uv + vec2(texel.x, 0.0)).rgb) - centerLum;
        float cy = lum(texture2D(u_tex, uv + vec2(0.0, texel.y)).rgb) - centerLum;
        return normalize(vec3(-cx * intensity, -cy * intensity, 1.0));
      }

      vec3 calcHeightNormal(vec2 uv, vec2 res, float centerHeight) {
        vec2 texel = 1.0 / res;
        float cx = texture2D(u_height, uv + vec2(texel.x, 0.0)).r - centerHeight;
        float cy = texture2D(u_height, uv + vec2(0.0, texel.y)).r - centerHeight;
        return normalize(vec3(-cx * 20.0, -cy * 20.0, 1.0));
      }

      void main() {
        if (u_hasImage == 0) {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
          return;
        }

        float heightValue = texture2D(u_height, v_uv).r;
        // Not raised by the pointer: every term below is multiplied by 0, so the result is this flat colour.
        if (heightValue <= 0.0) {
          gl_FragColor = vec4(u_lowColor, u_minAlpha);
          return;
        }

        float pageY = (u_resolution.y - gl_FragCoord.y) + u_scrollY;
        vec2 texUV = vec2(gl_FragCoord.x, pageY) / u_imgRes;
        texUV *= u_repeat;
        texUV = fract(texUV);

        vec3 baseSample = texture2D(u_tex, texUV).rgb;
        float texHeight = lum(baseSample);

        float combinedHeight = heightValue * texHeight;
        float heightT = clamp(combinedHeight, 0.0, 1.0);
        vec3 albedo = mix(u_lowColor, u_highColor, heightT);

        vec3 nTex = calcNormal(texUV, u_imgRes, u_reliefIntensity * combinedHeight, texHeight);
        vec3 nHeight = calcHeightNormal(v_uv, u_simRes, heightValue);
        vec3 combinedNormal = normalize(vec3(nTex.xy + nHeight.xy * combinedHeight, 1.0));

        vec2 parallaxUV = texUV + (combinedNormal.xy * (u_parallax / u_imgRes) * combinedHeight);
        parallaxUV = fract(parallaxUV);

        float parallaxLum = lum(texture2D(u_tex, parallaxUV).rgb);
        vec3 finalNormal = calcNormal(parallaxUV, u_imgRes, u_reliefIntensity * combinedHeight, parallaxLum);
        finalNormal = normalize(vec3(finalNormal.xy + nHeight.xy * combinedHeight, 1.0));

        const vec3 L = vec3(0.4472, 0.5367, 0.7155);
        const vec3 V = vec3(0.0, 0.0, 1.0);

        float fixedDiff = max(dot(finalNormal, L), 0.0);
        vec3 fixedR = reflect(-L, finalNormal);
        float fixedSpec = pow(max(dot(V, fixedR), 0.0), u_shininess);
        vec3 fixedLighting = combinedHeight * (u_diffuse * fixedDiff + u_specular * fixedSpec) * albedo;

        vec3 mouseLighting = vec3(0.0);
        if (u_mouse.x > -9000.0) {
          vec2 screenPos = gl_FragCoord.xy;
          vec3 mousePos3D = vec3(u_mouse.x, u_mouse.y, u_mouseLightHeight);
          vec3 surfacePos = vec3(screenPos, combinedHeight * u_reliefIntensity);
          vec3 toMouse = mousePos3D - surfacePos;
          float mouseDist = length(toMouse);
          vec3 mouseDir = normalize(toMouse);

          float mouseLightAttenuation = 1.0 - smoothstep(0.0, u_mouseLightRadius, mouseDist);
          float mouseLightNdotL = max(dot(finalNormal, mouseDir), 0.0);

          float shadow = 1.0;
          if (combinedHeight > 0.05) {
            float angleToLight = max(0.0, -mouseDir.z);
            float shadowAmount = combinedHeight * angleToLight * u_shadowStrength;
            shadow = 1.0 - (shadowAmount * mouseLightAttenuation);
            shadow = clamp(shadow, 0.2, 1.0);
          }

          float mouseDiff = mouseLightNdotL * u_diffuse * mouseLightAttenuation * u_mouseLightIntensity * shadow;
          vec3 mouseR = reflect(-mouseDir, finalNormal);
          float mouseSpec = pow(max(dot(V, mouseR), 0.0), u_shininess * 0.8) * u_specular * mouseLightAttenuation * u_mouseLightIntensity * shadow;

          mouseLighting = (mouseDiff + mouseSpec) * albedo;
        }

        float ambient = mix(u_baseAmbient, u_activeAmbient, combinedHeight);
        vec3 lit = albedo * ambient + fixedLighting + mouseLighting;
        vec3 color = mix(albedo, lit, combinedHeight);

        float alpha = mix(u_minAlpha, 1.0, smoothstep(0.0, 0.05, heightValue));
        gl_FragColor = vec4(color, alpha);
      }
    `;

type Uniforms = Record<string, WebGLUniformLocation | null>;

export class DynamicReliefLampEffect {
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private mouse = { x: -9999, y: -9999 };
  private scrollY = 0;
  private options: ReliefOptions;
  private progUpdate!: WebGLProgram;
  private progRender!: WebGLProgram;
  private vbo: WebGLBuffer | null = null;
  private simW = 0;
  private simH = 0;
  private heightTex: WebGLTexture[] = [];
  private heightFbo: WebGLFramebuffer[] = [];
  private ping = 0;
  private imageTexture: WebGLTexture | null = null;
  private imgRes: [number, number] = [1, 1];
  private hasImage = false;
  private raf = 0;
  private isPaused = false;
  private restFrames = 0;
  private uUpdate: Uniforms = {};
  private uRender: Uniforms = {};

  private loopTick = () => this.loop();
  private _onResize = () => this.resizeTo(window.innerWidth, window.innerHeight);
  private _onMouseMove = (e: MouseEvent) => {
    const p = this.getCanvasCoords(e.clientX, e.clientY);
    this.mouse.x = p.x;
    this.mouse.y = p.y;
  };
  private _onMouseLeave = () => {
    this.mouse.x = -9999;
    this.mouse.y = -9999;
  };
  private _onTouchMove = (e: TouchEvent) => {
    if (!e.touches.length) return;
    const t = e.touches[0];
    const p = this.getCanvasCoords(t.clientX, t.clientY);
    this.mouse.x = p.x;
    this.mouse.y = p.y;
  };
  private _onTouchEnd = () => this._onMouseLeave();

  constructor(canvas: HTMLCanvasElement, options: Partial<ReliefOptions> = {}) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl', { alpha: false, depth: false, antialias: false, premultipliedAlpha: false });
    if (!gl) throw new Error('WebGL not supported');
    this.gl = gl;
    this.options = {
      radius: 280, riseSpeed: 0.25, decaySpeed: 0.015, spread: 0.32, simScale: 0.4,
      lowColor: [0.07, 0.07, 0.07], highColor: [0.95, 0.07, 0.07], backgroundColor: [0.07, 0.07, 0.07, 1],
      reliefIntensity: 18, parallax: 8, baseAmbient: 0.08, activeAmbient: 0.25, diffuse: 2.2, specular: 1.8,
      shininess: 32, textureBrightnessPower: 0.8, textureBrightnessMin: 0.3, textureBrightnessMax: 1,
      minAlpha: 0.35, mouseLightHeight: 400, mouseLightRadius: 600, mouseLightIntensity: 1.5,
      shadowStrength: 0.4, repeatX: 3, repeatY: 3, autoResize: true,
      ...options,
    };
    this.initGL();
    const w = Math.max(1, canvas.clientWidth || window.innerWidth);
    const h = Math.max(1, canvas.clientHeight || window.innerHeight);
    this.resizeTo(w, h);
    this.bindEvents();
    this.loop();
  }

  private applyClearColor() {
    const [r, g, b, a] = this.options.backgroundColor;
    this.gl.clearColor(r, g, b, a);
  }

  private getCanvasCoords(x: number, y: number) {
    const r = this.canvas.getBoundingClientRect();
    return { x: x - r.left, y: y - r.top };
  }

  setBackgroundColor(c: [number, number, number, number]) {
    this.options.backgroundColor = c;
    this.applyClearColor();
  }

  setImage(src: string) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.src = src;
    img.onload = () => this.uploadImage(img);
    img.onerror = () => {
      console.error('[DynamicReliefLampEffect] Image load failed:', src);
      this.hasImage = false;
    };
  }

  setScroll(y: number) {
    this.scrollY = y;
  }

  pause() {
    if (this.isPaused) return;
    this.isPaused = true;
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
  }

  resume() {
    if (!this.isPaused) return;
    this.isPaused = false;
    if (!this.raf) this.raf = requestAnimationFrame(this.loopTick);
  }

  destroy() {
    this.isPaused = true;
    cancelAnimationFrame(this.raf);
    const gl = this.gl;
    if (this.imageTexture) gl.deleteTexture(this.imageTexture);
    for (const t of this.heightTex) gl.deleteTexture(t);
    for (const f of this.heightFbo) gl.deleteFramebuffer(f);
    if (this.vbo) gl.deleteBuffer(this.vbo);
    if (this.progUpdate) gl.deleteProgram(this.progUpdate);
    if (this.progRender) gl.deleteProgram(this.progRender);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('mousemove', this._onMouseMove);
    window.removeEventListener('mouseleave', this._onMouseLeave);
    window.removeEventListener('touchmove', this._onTouchMove);
    window.removeEventListener('touchend', this._onTouchEnd);
  }

  private initGL() {
    const gl = this.gl;
    this.progUpdate = this.createProgram(VERT, FRAG_UPDATE);
    this.progRender = this.createProgram(VERT, FRAG_RENDER);
    this.vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    this.bindQuadAttrib(this.progUpdate);
    this.bindQuadAttrib(this.progRender);

    const loc = (p: WebGLProgram, names: Record<string, string>) =>
      Object.fromEntries(Object.entries(names).map(([k, n]) => [k, gl.getUniformLocation(p, n)]));

    gl.useProgram(this.progUpdate);
    this.uUpdate = loc(this.progUpdate, {
      prev: 'u_prev', tex: 'u_tex', simRes: 'u_simRes', resolution: 'u_resolution', imgRes: 'u_imgRes',
      repeat: 'u_repeat', scrollY: 'u_scrollY', mouse: 'u_mouse', radius: 'u_radius', rise: 'u_rise',
      decay: 'u_decay', spread: 'u_spread', texBrightnessPower: 'u_texBrightnessPower',
      texBrightnessMin: 'u_texBrightnessMin', texBrightnessMax: 'u_texBrightnessMax',
    });
    gl.uniform1i(this.uUpdate.prev, 0);
    gl.uniform1i(this.uUpdate.tex, 1);

    gl.useProgram(this.progRender);
    this.uRender = loc(this.progRender, {
      height: 'u_height', tex: 'u_tex', resolution: 'u_resolution', simRes: 'u_simRes', imgRes: 'u_imgRes',
      scrollY: 'u_scrollY', repeat: 'u_repeat', lowColor: 'u_lowColor', highColor: 'u_highColor',
      minAlpha: 'u_minAlpha', reliefIntensity: 'u_reliefIntensity', parallax: 'u_parallax',
      baseAmbient: 'u_baseAmbient', activeAmbient: 'u_activeAmbient', diffuse: 'u_diffuse',
      specular: 'u_specular', shininess: 'u_shininess', mouse: 'u_mouse', mouseLightHeight: 'u_mouseLightHeight',
      mouseLightRadius: 'u_mouseLightRadius', mouseLightIntensity: 'u_mouseLightIntensity',
      shadowStrength: 'u_shadowStrength', hasImage: 'u_hasImage',
    });
    gl.uniform1i(this.uRender.height, 0);
    gl.uniform1i(this.uRender.tex, 1);

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    this.applyClearColor();
  }

  private bindQuadAttrib(p: WebGLProgram) {
    const gl = this.gl;
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    const a = gl.getAttribLocation(p, 'a_position');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  }

  resizeTo(cssW: number, cssH: number) {
    const gl = this.gl;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const w = Math.max(1, cssW);
    const h = Math.max(1, cssH);
    const pw = Math.floor(w * dpr);
    const ph = Math.floor(h * dpr);
    if (pw === this.width && ph === this.height && dpr === this.dpr) return;
    this.dpr = dpr;
    this.width = pw;
    this.height = ph;
    this.restFrames = 0;
    this.canvas.width = pw;
    this.canvas.height = ph;
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    gl.viewport(0, 0, pw, ph);
    this.simW = Math.max(2, Math.floor(pw * this.options.simScale));
    this.simH = Math.max(2, Math.floor(ph * this.options.simScale));
    for (const t of this.heightTex) gl.deleteTexture(t);
    for (const f of this.heightFbo) gl.deleteFramebuffer(f);
    const a = this.createHeightTarget(this.simW, this.simH);
    const b = this.createHeightTarget(this.simW, this.simH);
    this.heightTex = [a.tex, b.tex];
    this.heightFbo = [a.fbo, b.fbo];
    this.ping = 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.heightFbo[0]);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.heightFbo[1]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.applyClearColor();
  }

  private createHeightTarget(w: number, h: number) {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo };
  }

  private loop() {
    if (this.isPaused) { this.raf = 0; return; }
    const gl = this.gl;
    const o = this.options;
    // Once the pointer has been out of reach long enough for the relief to sink back, the picture is flat and
    // no longer depends on the scroll position: nothing to draw until it returns.
    const { x, y } = this.mouse;
    const near = x > -o.radius && y > -o.radius && x < this.width / this.dpr + o.radius && y < this.height / this.dpr + o.radius;
    this.restFrames = near || !this.hasImage ? 0 : this.restFrames + 1;
    if (this.restFrames > 240) { this.raf = requestAnimationFrame(this.loopTick); return; }
    const src = this.ping;
    const dst = 1 - this.ping;

    // Pass 1: height simulation
    gl.useProgram(this.progUpdate);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.heightFbo[dst]);
    gl.viewport(0, 0, this.simW, this.simH);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heightTex[src]);
    if (this.hasImage && this.imageTexture) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.imageTexture);
    }
    const mx = this.mouse.x * this.dpr * (this.simW / this.width);
    const my = (this.height - this.mouse.y * this.dpr) * (this.simH / this.height);
    const u = this.uUpdate;
    gl.uniform2f(u.simRes, this.simW, this.simH);
    gl.uniform2f(u.resolution, this.width, this.height);
    gl.uniform2f(u.imgRes, this.imgRes[0], this.imgRes[1]);
    gl.uniform2f(u.repeat, o.repeatX, o.repeatY);
    gl.uniform1f(u.scrollY, this.scrollY * this.dpr);
    gl.uniform2f(u.mouse, mx, my);
    gl.uniform1f(u.radius, o.radius * this.dpr * (this.simW / this.width));
    gl.uniform1f(u.rise, o.riseSpeed);
    gl.uniform1f(u.decay, o.decaySpeed);
    gl.uniform1f(u.spread, o.spread);
    gl.uniform1f(u.texBrightnessPower, o.textureBrightnessPower);
    gl.uniform1f(u.texBrightnessMin, o.textureBrightnessMin);
    gl.uniform1f(u.texBrightnessMax, o.textureBrightnessMax);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // Pass 2: lit relief render
    gl.useProgram(this.progRender);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.width, this.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heightTex[dst]);
    if (this.hasImage && this.imageTexture) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.imageTexture);
    }
    const r = this.uRender;
    gl.uniform2f(r.resolution, this.width, this.height);
    gl.uniform2f(r.simRes, this.simW, this.simH);
    gl.uniform2f(r.imgRes, this.imgRes[0], this.imgRes[1]);
    gl.uniform1f(r.scrollY, this.scrollY * this.dpr);
    gl.uniform2f(r.repeat, o.repeatX, o.repeatY);
    gl.uniform3f(r.lowColor, o.lowColor[0], o.lowColor[1], o.lowColor[2]);
    gl.uniform3f(r.highColor, o.highColor[0], o.highColor[1], o.highColor[2]);
    gl.uniform1f(r.minAlpha, o.minAlpha);
    gl.uniform1f(r.reliefIntensity, o.reliefIntensity);
    gl.uniform1f(r.parallax, o.parallax * this.dpr);
    gl.uniform2f(r.mouse, this.mouse.x * this.dpr, this.height - this.mouse.y * this.dpr);
    gl.uniform1f(r.baseAmbient, o.baseAmbient);
    gl.uniform1f(r.activeAmbient, o.activeAmbient);
    gl.uniform1f(r.diffuse, o.diffuse);
    gl.uniform1f(r.specular, o.specular);
    gl.uniform1f(r.shininess, o.shininess);
    gl.uniform1f(r.mouseLightHeight, o.mouseLightHeight);
    gl.uniform1f(r.mouseLightRadius, o.mouseLightRadius);
    gl.uniform1f(r.mouseLightIntensity, o.mouseLightIntensity);
    gl.uniform1f(r.shadowStrength, o.shadowStrength);
    gl.uniform1i(r.hasImage, this.hasImage ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    this.ping = dst;
    this.raf = requestAnimationFrame(this.loopTick);
  }

  private nextPow2(v: number) {
    let p = 1;
    while (p < v) p <<= 1;
    return p;
  }

  // WebGL1 needs power-of-two textures for REPEAT wrapping + mipmaps.
  private makePOT(img: HTMLImageElement) {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const c = document.createElement('canvas');
    c.width = this.nextPow2(w);
    c.height = this.nextPow2(h);
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  }

  private uploadImage(img: HTMLImageElement) {
    const gl = this.gl;
    const pot = this.makePOT(img);
    this.imgRes = [pot.width, pot.height];
    if (this.imageTexture) gl.deleteTexture(this.imageTexture);
    this.imageTexture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.imageTexture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pot);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    this.hasImage = true;
  }

  private createProgram(vs: string, fs: string) {
    const gl = this.gl;
    const p = gl.createProgram();
    if (!p) throw new Error('Program create failed');
    const v = this.compileShader(gl.VERTEX_SHADER, vs);
    const f = this.compileShader(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(p);
      gl.deleteProgram(p);
      throw new Error('Program link failed: ' + log);
    }
    gl.deleteShader(v);
    gl.deleteShader(f);
    return p;
  }

  private compileShader(type: number, src: string) {
    const gl = this.gl;
    const s = gl.createShader(type);
    if (!s) throw new Error('Shader create failed');
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error('Shader compile failed: ' + log);
    }
    return s;
  }

  private bindEvents() {
    if (this.options.autoResize) window.addEventListener('resize', this._onResize, { passive: true });
    window.addEventListener('mousemove', this._onMouseMove, { passive: true });
    window.addEventListener('mouseleave', this._onMouseLeave, { passive: true });
    window.addEventListener('touchmove', this._onTouchMove, { passive: true });
    window.addEventListener('touchend', this._onTouchEnd, { passive: true });
  }
}
