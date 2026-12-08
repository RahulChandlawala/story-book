/**
 * GPU programs for the atmosphere layer. Particles move entirely in the
 * vertex shader (positions wrap inside a box that follows the camera), so
 * the CPU only updates a handful of uniforms each frame.
 */

export const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uDensity;
  uniform float uTurbulence;
  uniform float uScroll;
  uniform float uHeightPx;
  uniform vec3 uOffset;
  uniform vec3 uBox;

  attribute vec4 aSeed;   // xyz: home position in [0,1), w: random
  attribute float aIndex; // i / count, for density

  varying float vAlpha;
  varying float vTint;
  varying float vSeed;

  void main() {
    float pace = 0.6 + aSeed.w * 0.8;
    vec3 span = uBox * 2.0;

    // Drift, plus scroll parallax: nearer particles move further.
    vec3 p = aSeed.xyz + (uOffset * pace) / span;
    p.y += uScroll * (0.35 + aSeed.z) / span.y;
    p = fract(p) - 0.5;

    vec3 pos = p * span;
    pos.z -= 2.0;
    pos.x += sin(uTime * 0.6 + aSeed.w * 40.0) * uTurbulence * 0.3;
    pos.y += cos(uTime * 0.5 + aSeed.x * 30.0) * uTurbulence * 0.2;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float inUse = step(aIndex, uDensity);
    float size = uSize * (0.5 + aSeed.w);
    gl_PointSize = inUse * size * projectionMatrix[1][1] * uHeightPx * 0.5 / -mv.z;

    // Fade at the box edges so wrapping never pops into view.
    vec3 edge = smoothstep(0.5, 0.4, abs(p));
    vAlpha = edge.x * edge.y * edge.z;
    vTint = fract(aSeed.w * 7.0);
    vSeed = aSeed.w;
  }
`;

export const particleFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  uniform float uTwinkle;
  uniform float uStreak;
  uniform float uTime;

  varying float vAlpha;
  varying float vTint;
  varying float vSeed;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float glow = exp(-dot(c, c) * 18.0);
    float streak = smoothstep(0.035, 0.0, abs(c.x)) * smoothstep(0.5, 0.05, abs(c.y));
    float shape = mix(glow, streak, uStreak);

    float flicker = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (1.5 + vSeed * 3.0) + vSeed * 60.0));
    float a = shape * vAlpha * mix(1.0, flicker, uTwinkle) * uOpacity;
    if (a < 0.004) discard;

    // Premultiplied and laid over the page, so it reads on light paintings too.
    gl_FragColor = vec4(mix(uColorA, uColorB, vTint) * a, a);
  }
`;

export const hazeVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const hazeFragment = /* glsl */ `
  uniform float uTime;
  uniform float uAspect;
  uniform float uMist;
  uniform float uRays;
  uniform float uOpacity;
  uniform vec3 uMistColor;
  uniform vec3 uRayColor;
  uniform vec2 uPointer;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 q = vec2(vUv.x * uAspect, vUv.y);

    // Haze: two layers of slow noise, thicker near the ground.
    float n = fbm(q * 2.2 + vec2(uTime * 0.03, uTime * 0.012));
    float haze = fbm(q * 3.6 - vec2(uTime * 0.02, 0.0) + n);
    haze = smoothstep(0.35, 0.85, haze) * (1.0 - vUv.y * 0.75);
    float mistA = haze * uMist;

    // Light shafts fanning down from above, leaning with the pointer.
    vec2 light = vec2(0.72 + uPointer.x * 0.06, 1.2);
    vec2 d = vUv - light;
    float angle = atan(d.x, -d.y);
    float shafts = fbm(vec2(angle * 7.0, uTime * 0.04));
    shafts = pow(shafts, 3.0) * smoothstep(1.5, 0.0, length(d * vec2(uAspect, 1.0)));
    float rayA = shafts * uRays;

    vec3 color = uMistColor * mistA + uRayColor * rayA;
    float alpha = (mistA + rayA * 0.4) * uOpacity;
    gl_FragColor = vec4(color * uOpacity, alpha);
  }
`;
