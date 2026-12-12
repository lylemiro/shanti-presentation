import React, { useEffect, useRef } from 'react';
import { FluidPaletteMode, interpolateFluidBlobs } from '../utils/presentation';

interface FluidCanvasProps {
  progressRef: React.MutableRefObject<number>;
  paletteMode: FluidPaletteMode;
}

const VS_SOURCE = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Bespoke Ayurvedic Botanical 3D Raymarched Fluid Shader:
// Features organic lotus-petal spiral micro-ribbing, warm turmeric-honey & tulsi-emerald
// subsurface translucency, caustic golden speculars, and interactive cursor/click ripples.
function createFragmentShader(maxSteps: number): string {
  return `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_palette;
    uniform vec2 u_mouse;
    uniform float u_pulse;
    uniform vec4 u_blobs[6];

    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    float mapScene(vec3 p) {
      // Smooth singularity-free 3D botanical silk ripples & organic leaf-vein curvature
      float botanicalFold = sin(p.x * 4.4 + p.z * 3.6 + u_time * 0.85) * cos(p.y * 4.2 - p.z * 3.1 - u_time * 0.72) * (0.016 + u_pulse * 0.014);
      float pranaWave = sin(p.x * 6.2 - p.y * 5.4 + u_time * 1.05) * sin(p.z * 5.2 + u_time * 0.75) * (0.012 + u_pulse * 0.012);
      float microSilk = sin((p.x + p.y) * 9.0 - u_time * 1.2) * (0.005 + u_pulse * 0.006);

      float d = 100.0;
      for (int i = 0; i < 6; i++) {
        float di = length(p - u_blobs[i].xyz) - u_blobs[i].w;
        d = smin(d, di, 0.24);
      }
      return d + botanicalFold + pranaWave + microSilk;
    }

    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.0024, 0.0);
      return normalize(vec3(
        mapScene(p + e.xyy) - mapScene(p - e.xyy),
        mapScene(p + e.yxy) - mapScene(p - e.yxy),
        mapScene(p + e.yyx) - mapScene(p - e.yyx)
      ));
    }

    vec3 ayurvedicBotanicalEnv(vec3 r, vec3 n, vec3 v, vec3 pos, float pal) {
      float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.2);
      float flow = sin(r.x * 3.2 + r.y * 2.8 + u_time * 0.42) * 0.5 + 0.5;
      float veins = cos(pos.y * 4.6 - pos.x * 3.1 + u_time * 0.35) * 0.5 + 0.5;

      vec3 creamHighlight = vec3(0.99, 0.98, 0.92);
      vec3 colLeaf, colNectar, colAccent, rimCol;

      if (pal < 0.5) {
        // Herbal Gold — Fresh Tulsi Emerald + Golden Turmeric Honey + Warm Saffron
        colLeaf   = vec3(0.16, 0.64, 0.40);
        colNectar = vec3(0.96, 0.78, 0.26);
        colAccent = vec3(0.56, 0.88, 0.64);
        rimCol    = vec3(0.08, 0.36, 0.20);
      } else {
        // Morning Dew — Pure Botanical Jade Water + Lotus Rose + Sunlit Amber
        colLeaf   = vec3(0.32, 0.80, 0.74);
        colNectar = vec3(0.96, 0.72, 0.58);
        colAccent = vec3(0.70, 0.94, 0.84);
        rimCol    = vec3(0.11, 0.45, 0.44);
      }

      vec3 blend = mix(colLeaf, colNectar, flow * 0.78);
      blend = mix(blend, colAccent, veins * 0.48);

      // Luminous inner botanical glow + translucent rim depth
      vec3 col = mix(creamHighlight, blend, 0.70);
      col = mix(col, mix(colLeaf, rimCol, 0.54), fresnel * 0.84);
      return col;
    }

    void main() {
      vec2 aspectUV = (v_uv - 0.5) * 2.0;
      aspectUV.x *= u_res.x / max(1.0, u_res.y);

      vec3 ro = vec3(0.0, 0.0, 2.5);
      vec3 rd = normalize(vec3(aspectUV * 0.40, -1.0));

      float t = 0.0;
      float hit = 0.0;
      float minDist = 100.0;

      for (int i = 0; i < ${maxSteps}; i++) {
        vec3 p = ro + rd * t;
        float d = mapScene(p);
        minDist = min(minDist, d);
        if (d < 0.0022) {
          hit = 1.0;
          break;
        }
        if (t > 4.4) break;
        t += d * 0.86;
      }

      if (hit < 0.5) {
        float aura = smoothstep(0.055, 0.0, minDist) * 0.16;
        vec3 auraCol = u_palette < 0.5 ? vec3(0.84, 0.68, 0.20) : vec3(0.24, 0.70, 0.64);
        gl_FragColor = vec4(auraCol, aura);
        return;
      }

      vec3 pos = ro + rd * t;
      vec3 nor = calcNormal(pos);
      vec3 viewDir = -rd;
      vec3 refl = reflect(-viewDir, nor);

      vec3 col = ayurvedicBotanicalEnv(refl, nor, viewDir, pos, u_palette);

      // Warm morning sun key light (tracks cursor) + cool foliage fill light
      vec3 sunLight = normalize(vec3(-0.55 + u_mouse.x * 0.42, 0.82 + u_mouse.y * 0.42, 0.92));
      vec3 bounceLight = normalize(vec3(0.75 - u_mouse.x * 0.22, -0.45 - u_mouse.y * 0.22, 0.72));

      float specSun = pow(max(dot(reflect(-sunLight, nor), viewDir), 0.0), 38.0);
      float specBounce = pow(max(dot(reflect(-bounceLight, nor), viewDir), 0.0), 18.0);
      float diff = max(dot(nor, sunLight), 0.0) * 0.22 + 0.84;

      // Subsurface honey/leaf warmth glow when backlit
      float sss = pow(clamp(dot(viewDir, -sunLight) * 0.5 + 0.5, 0.0, 1.0), 2.0) * 0.16;
      vec3 sssCol = u_palette < 0.5 ? vec3(0.98, 0.82, 0.30) : vec3(0.64, 0.96, 0.86);

      col *= diff;
      col += sssCol * sss;
      col += vec3(1.0, 0.98, 0.90) * specSun * (0.82 + u_pulse * 0.24);
      col += (u_palette < 0.5 ? vec3(0.98, 0.88, 0.48) : vec3(0.78, 0.96, 0.94)) * specBounce * 0.42;

      float rimAlpha = smoothstep(0.0, 0.14, dot(nor, viewDir) + 0.14);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), rimAlpha);
    }
  `;
}

function isSoftwareWebGL(gl: WebGLRenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return false;
  }
}

export const FluidCanvas: React.FC<FluidCanvasProps> = ({ progressRef, paletteMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paletteRef = useRef<FluidPaletteMode>(paletteMode);
  const mouseRef = useRef({ x: 0, y: 0 });
  const pulseRef = useRef<number>(0);

  useEffect(() => {
    paletteRef.current = paletteMode;
    pulseRef.current = Math.max(pulseRef.current, 0.85);
  }, [paletteMode]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      mouseRef.current.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };
    const onPointerDown = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      mouseRef.current.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      pulseRef.current = 1.0;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId = 0;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const drawFallback = (now: number) => {
        const time = now * 0.001;
        pulseRef.current *= 0.94;
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        ctx.clearRect(0, 0, w, h);
        const blobs = interpolateFluidBlobs(
          progressRef.current,
          time,
          mouseRef.current.x,
          mouseRef.current.y,
          pulseRef.current
        );
        const isGold = paletteRef.current === 'herbal-gold';
        for (let i = 0; i < 6; i++) {
          const bx = w * 0.5 + blobs[i * 4] * (h * 0.5);
          const by = h * 0.5 - blobs[i * 4 + 1] * (h * 0.5);
          const br = blobs[i * 4 + 3] * (h * 0.55);
          const grad = ctx.createRadialGradient(
            bx - br * 0.25,
            by - br * 0.25,
            br * 0.1,
            bx,
            by,
            br
          );
          if (isGold) {
            grad.addColorStop(0, 'rgba(255, 251, 232, 0.96)');
            grad.addColorStop(0.45, 'rgba(245, 208, 66, 0.84)');
            grad.addColorStop(0.85, 'rgba(22, 132, 74, 0.78)');
            grad.addColorStop(1, 'rgba(22, 132, 74, 0)');
          } else {
            grad.addColorStop(0, 'rgba(246, 255, 252, 0.96)');
            grad.addColorStop(0.45, 'rgba(132, 224, 208, 0.84)');
            grad.addColorStop(0.85, 'rgba(232, 168, 136, 0.78)');
            grad.addColorStop(1, 'rgba(232, 168, 136, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
        }
        rafId = requestAnimationFrame(drawFallback);
      };
      rafId = requestAnimationFrame(drawFallback);
      return () => cancelAnimationFrame(rafId);
    }

    const softwareGl = isSoftwareWebGL(gl);
    const fsSource = createFragmentShader(softwareGl ? 32 : 48);

    const compileShader = (type: number, src: string) => {
      const s = gl!.createShader(type);
      if (!s) return null;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VS_SOURCE);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uPalette = gl.getUniformLocation(prog, 'u_palette');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uPulse = gl.getUniformLocation(prog, 'u_pulse');
    const uBlobs: (WebGLUniformLocation | null)[] = [];
    for (let i = 0; i < 6; i++) {
      uBlobs.push(gl.getUniformLocation(prog, `u_blobs[${i}]`));
    }

    const resize = () => {
      const dpr = softwareGl ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.65);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl!.viewport(0, 0, w, h);
      }
    };
    window.addEventListener('resize', resize);
    resize();

    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let smoothPalette = paletteRef.current === 'herbal-gold' ? 0 : 1;
    let lastFrame = 0;

    const render = (now: number) => {
      if (softwareGl && now - lastFrame < 66) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastFrame = now;

      resize();
      const time = now * 0.001;
      const targetPal = paletteRef.current === 'herbal-gold' ? 0 : 1;
      smoothMouseX += (mouseRef.current.x - smoothMouseX) * 0.08;
      smoothMouseY += (mouseRef.current.y - smoothMouseY) * 0.08;
      smoothPalette += (targetPal - smoothPalette) * 0.1;
      pulseRef.current *= 0.92;
      if (pulseRef.current < 0.004) pulseRef.current = 0;

      const blobs = interpolateFluidBlobs(
        progressRef.current,
        time,
        smoothMouseX,
        smoothMouseY,
        pulseRef.current
      );

      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);

      gl!.uniform2f(uRes, canvas.width, canvas.height);
      gl!.uniform1f(uTime, time);
      gl!.uniform1f(uPalette, smoothPalette);
      gl!.uniform2f(uMouse, smoothMouseX, smoothMouseY);
      gl!.uniform1f(uPulse, pulseRef.current);

      for (let i = 0; i < 6; i++) {
        gl!.uniform4f(
          uBlobs[i],
          blobs[i * 4 + 0],
          blobs[i * 4 + 1],
          blobs[i * 4 + 2],
          blobs[i * 4 + 3]
        );
      }

      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      id="fluid-canvas"
      data-testid="fluid-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-screen w-screen"
    />
  );
};
