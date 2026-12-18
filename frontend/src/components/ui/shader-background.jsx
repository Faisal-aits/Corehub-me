import { useEffect, useRef } from 'react'
import { isAuditBot, reducedMotion } from '../../utils/audit'
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FS = `precision mediump float;uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.);
float a=n(q*1.6+vec2(t*.04,t*.02)),b=n(q*2.4-vec2(t*.03,0.)+a);
float g=smoothstep(.15,.9,1.-length((uv-vec2(.72,.78+.04*sin(t*.2)))*vec2(1.,.9)))*(.55+.45*b);
vec3 obsidian=vec3(.063,.051,.051);
vec3 burgundy=vec3(.251,.078,.090);
vec3 gold=vec3(.194,.161,.117);
vec3 col=mix(obsidian,mix(burgundy,gold,.22),g*.85)+.014*b;
gl_FragColor=vec4(col,1.);}`
export default function ShaderBackground() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current; if (!c || isAuditBot) return
    const gl = c.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return
    const sh = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); return s }
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const ur = gl.getUniformLocation(pg, 'r'), ut = gl.getUniformLocation(pg, 't')
    const size = () => { const d = Math.min(devicePixelRatio, 1.25) * 0.5; c.width = innerWidth * d; c.height = innerHeight * d; gl.viewport(0, 0, c.width, c.height) }
    size(); addEventListener('resize', size)
    let raf; const t0 = performance.now()
    const draw = () => { gl.uniform2f(ur, c.width, c.height); gl.uniform1f(ut, (performance.now() - t0) / 1000); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); if (!reducedMotion) raf = requestAnimationFrame(draw) }
    draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full bg-ink" />
}
