import { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform, Vec3 } from 'ogl';

const TAU = Math.PI * 2;

function hexToRgbArray(hex) {
  const clean = (hex || '#000000').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function shortestAngleDiff(target, current) {
  let diff = (target - current) % TAU;
  if (diff > Math.PI) diff -= TAU;
  if (diff < -Math.PI) diff += TAU;
  return diff;
}

const VERTEX_SHADER = `
  precision highp float;
  attribute vec3 position;
  attribute vec2 uv;

  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uCurve;
  uniform float uRadius;
  uniform float uIsWheel;
  uniform float uIsPanorama;
  uniform float uStretch;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec3 p = position;

    float effectiveRadius = max(uRadius + uStretch, 0.2);

    if (uCurve > 0.001) {
      if (uIsWheel > 0.5) {
        float phi = (p.y / effectiveRadius) * uCurve;
        float arcR = effectiveRadius / uCurve;
        p.y = sin(phi) * arcR;
        p.z += (cos(phi) - 1.0) * arcR;
      } else {
        float phi = (p.x / effectiveRadius) * uCurve;
        float arcR = effectiveRadius / uCurve;
        p.x = sin(phi) * arcR;
        float bendSign = uIsPanorama > 0.5 ? -1.0 : 1.0;
        p.z += bendSign * (cos(phi) - 1.0) * arcR;
      }
    }

    vec4 worldPosition = modelViewMatrix * vec4(p, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D tMap;
  uniform vec2 uCardSize;
  uniform float uCornerRadius;
  uniform float uDepthFade;
  uniform vec3 uFadeColor;
  uniform float uInnerShade;
  uniform float uFrontZ;
  uniform float uBackZ;
  uniform float uAlpha;
  uniform float uIsPanorama;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  float roundedBoxSDF(vec2 centerPos, vec2 halfSize, float radius) {
    vec2 q = abs(centerPos) - halfSize + radius;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
  }

  void main() {
    vec2 halfSize = uCardSize * 0.5;
    vec2 localPos = (vUv - 0.5) * uCardSize;
    float radius = min(uCornerRadius, min(halfSize.x, halfSize.y));
    float dist = roundedBoxSDF(localPos, halfSize, radius);
    float edgeAlpha = 1.0 - smoothstep(-0.008, 0.008, dist);

    if (edgeAlpha < 0.01) discard;

    vec2 sampleUv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    vec4 tex = texture2D(tMap, sampleUv);
    vec3 color = tex.rgb;

    // Back-face inner shade when seen through the ring
    if (!gl_FrontFacing && uIsPanorama < 0.5) {
      color *= clamp(uInnerShade, 0.1, 1.0);
    }

    // Distance depth fade toward background color
    float span = max(abs(uFrontZ - uBackZ), 0.001);
    float depthFactor = clamp(abs(uFrontZ - vWorldPos.z) / span, 0.0, 1.0);
    color = mix(color, uFadeColor, depthFactor * clamp(uDepthFade, 0.0, 1.0));

    gl_FragColor = vec4(color, tex.a * edgeAlpha * uAlpha);
  }
`;

const CircularCarousel = ({
  items = [],
  preset = 'cylinder',
  intro = 'rise',
  cardWidth = 220,
  aspectRatio = 1,
  gap = 25,
  curve,
  tilt,
  perspective,
  autoplay = 'drift',
  speed = 14,
  interval = 3,
  direction = 'left',
  draggable = true,
  momentum = 0.6,
  snap = true,
  pauseOnHover = true,
  focusOnClick = true,
  parallax = 0.3,
  stretch = 0.5,
  depthFade = 0.55,
  fadeColor = '#000000',
  innerShade = 0.6,
  cornerRadius = 12,
  captions = false,
  onChange,
  onItemClick,
  className = '',
  style,
}) => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Keep latest callbacks without recreating WebGL context
  const callbacksRef = useRef({ onChange, onItemClick });
  useEffect(() => {
    callbacksRef.current = { onChange, onItemClick };
  }, [onChange, onItemClick]);

  const safeItems = useMemo(() => (Array.isArray(items) ? items : []), [items]);

  // Preset defaults
  const resolvedCurve =
    curve !== undefined ? curve : preset === 'orbit' ? 0 : preset === 'panorama' ? 0.95 : 0.72;
  const resolvedTilt =
    tilt !== undefined ? tilt : preset === 'wheel' ? 0 : preset === 'panorama' ? 0 : -6;
  const resolvedPerspective =
    perspective !== undefined ? perspective : preset === 'panorama' ? 0 : 900;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || safeItems.length === 0) return;

    const renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    container.appendChild(gl.canvas);

    const camera = new Camera(gl, { fov: 42 });
    const scene = new Transform();
    const ringGroup = new Transform();
    ringGroup.setParent(scene);

    // Geometry with subdivisions so curved cards bend smoothly
    const geometry = new Plane(gl, {
      width: 1,
      height: 1,
      widthSegments: 24,
      heightSegments: 16,
    });

    const fadeRgb = hexToRgbArray(fadeColor);
    const count = safeItems.length;
    const isWheel = preset === 'wheel';
    const isOrbit = preset === 'orbit';
    const isPanorama = preset === 'panorama';

    // World sizing derived from props
    const unitScale = 0.01;
    const cardW = cardWidth * unitScale;
    const cardH = (cardWidth / Math.max(aspectRatio, 0.25)) * unitScale;
    const gapWorld = gap * unitScale;
    const circumference = Math.max(count, 3) * ((isWheel ? cardH : cardW) + gapWorld);
    const radius = circumference / TAU;
    const cornerRadiusWorld = cornerRadius * unitScale;

    // Create textures & meshes for each item
    const cards = safeItems.map((item, idx) => {
      const texture = new Texture(gl, {
        generateMipmaps: renderer.isWebgl2,
        minFilter: renderer.isWebgl2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR,
        magFilter: gl.LINEAR,
        wrapS: gl.CLAMP_TO_EDGE,
        wrapT: gl.CLAMP_TO_EDGE,
      });

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        texture.image = img;
      };
      img.src = item.src;

      const program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        transparent: true,
        cullFace: false,
        uniforms: {
          tMap: { value: texture },
          uCurve: { value: isOrbit ? 0 : resolvedCurve },
          uRadius: { value: radius },
          uIsWheel: { value: isWheel ? 1 : 0 },
          uIsPanorama: { value: isPanorama ? 1 : 0 },
          uStretch: { value: 0 },
          uCardSize: { value: [cardW, cardH] },
          uCornerRadius: { value: cornerRadiusWorld },
          uDepthFade: { value: depthFade },
          uFadeColor: { value: fadeRgb },
          uInnerShade: { value: innerShade },
          uFrontZ: { value: 0 },
          uBackZ: { value: -radius * 2 },
          uAlpha: { value: intro === 'none' ? 1 : 0 },
        },
      });

      const mesh = new Mesh(gl, { geometry, program });
      mesh.scale.set(cardW, cardH, 1);
      mesh.setParent(ringGroup);

      return {
        item,
        index: idx,
        baseAngle: (idx / count) * TAU,
        mesh,
        program,
        texture,
        introProgress: intro === 'none' ? 1 : 0,
      };
    });

    // Interaction & animation state
    const state = {
      angle: intro === 'spin' ? Math.PI * 0.85 : 0,
      targetAngle: null,
      velocity: 0,
      isDragging: false,
      isHovered: false,
      dragDistance: 0,
      lastPointerX: 0,
      lastPointerY: 0,
      pointerNdcX: 0,
      pointerNdcY: 0,
      lastIndex: 0,
      startTime: performance.now(),
      lastStepTime: performance.now(),
      camDist: 8,
    };

    const dirSign = direction === 'right' ? 1 : -1;

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 400;
      renderer.setSize(width, height);
      camera.perspective({ aspect: width / height });

      // Scale camera distance so the entire ring fits cleanly on desktop & mobile
      const fovRad = (42 * Math.PI) / 180;
      const desiredHalfWidth = (isWheel ? cardW * 0.9 : radius + cardW * 0.65);
      const fitDistX = desiredHalfWidth / (Math.tan(fovRad / 2) * (width / height));
      const fitDistY = (isWheel ? radius + cardH * 0.7 : cardH * 0.95) / Math.tan(fovRad / 2);
      const propDist = isPanorama ? 0.01 : Math.max(resolvedPerspective * unitScale, 3.5);
      state.camDist = isPanorama ? 0.01 : Math.max(fitDistX, fitDistY, propDist * 0.72);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Hit-test cards on click for focusOnClick & onItemClick
    const pickCardAtPointer = (clientX, clientY) => {
      const rect = gl.canvas.getBoundingClientRect();
      const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -(((clientY - rect.top) / rect.height) * 2 - 1);

      const tempVec = new Vec3();
      let bestCard = null;
      let bestDepth = Infinity;

      for (const card of cards) {
        // Get card world position
        card.mesh.worldMatrix.getTranslation(tempVec);
        // Project center
        tempVec.applyMatrix4(camera.viewMatrix);
        const viewZ = tempVec.z;
        tempVec.applyMatrix4(camera.projectionMatrix);

        // Estimate screen half-extents of card
        const halfW = (cardW * 0.55) / Math.max(Math.abs(viewZ) * Math.tan((42 * Math.PI) / 360) * camera.aspect, 0.1);
        const halfH = (cardH * 0.55) / Math.max(Math.abs(viewZ) * Math.tan((42 * Math.PI) / 360), 0.1);

        if (
          Math.abs(ndcX - tempVec.x) <= halfW &&
          Math.abs(ndcY - tempVec.y) <= halfH &&
          viewZ < 0 &&
          -viewZ < bestDepth
        ) {
          bestDepth = -viewZ;
          bestCard = card;
        }
      }
      return bestCard;
    };

    const onPointerDown = (e) => {
      state.pointerNdcX = ((e.clientX - container.getBoundingClientRect().left) / container.clientWidth) * 2 - 1;
      state.pointerNdcY = -(((e.clientY - container.getBoundingClientRect().top) / container.clientHeight) * 2 - 1);
      if (!draggable) return;
      state.isDragging = true;
      state.dragDistance = 0;
      state.targetAngle = null;
      state.velocity = 0;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;
      gl.canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      state.pointerNdcX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      state.pointerNdcY = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);

      if (!state.isDragging) return;
      const dx = e.clientX - state.lastPointerX;
      const dy = e.clientY - state.lastPointerY;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;

      const delta = isWheel ? dy : dx;
      state.dragDistance += Math.abs(dx) + Math.abs(dy);
      const angleDelta = delta * 0.0055 * (isPanorama ? -1 : 1);
      state.angle += angleDelta;
      state.velocity = angleDelta * 60;
    };

    const onPointerUp = (e) => {
      const wasClick = state.dragDistance < 6;
      state.isDragging = false;
      gl.canvas.releasePointerCapture?.(e.pointerId);

      if (wasClick) {
        const picked = pickCardAtPointer(e.clientX, e.clientY);
        if (picked) {
          if (focusOnClick) {
            const desiredAngle = isPanorama ? -picked.baseAngle : -picked.baseAngle;
            state.targetAngle = state.angle + shortestAngleDiff(desiredAngle, state.angle);
            state.velocity = 0;
          }
          callbacksRef.current.onItemClick?.(picked.item, picked.index);
        }
        return;
      }

      if (snap && autoplay !== 'drift' && Math.abs(state.velocity) < 0.35) {
        const step = TAU / count;
        const snapped = Math.round(state.angle / step) * step;
        state.targetAngle = snapped;
      }
    };

    const onWheel = (e) => {
      if (!draggable) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        state.targetAngle = null;
        const deltaAngle = -e.deltaX * 0.0025;
        state.angle += deltaAngle;
        state.velocity = deltaAngle * 45;
      }
    };

    const onPointerEnter = () => {
      state.isHovered = true;
    };
    const onPointerLeave = () => {
      state.isHovered = false;
      state.isDragging = false;
      state.pointerNdcX = 0;
      state.pointerNdcY = 0;
    };

    gl.canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    gl.canvas.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let prevTime = performance.now();

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const elapsed = (now - state.startTime) / 1000;

      // Autoplay & momentum physics
      const hoverPaused = pauseOnHover && state.isHovered;
      if (!state.isDragging) {
        if (state.targetAngle !== null) {
          const diff = state.targetAngle - state.angle;
          state.angle += diff * Math.min(1, dt * 7.5);
          if (Math.abs(diff) < 0.001) {
            state.angle = state.targetAngle;
            state.targetAngle = null;
          }
        } else {
          // Momentum decay
          const damping = Math.pow(0.06 + (1 - Math.min(momentum, 0.99)) * 0.75, dt);
          state.angle += state.velocity * dt;
          state.velocity *= damping;

          if (Math.abs(state.velocity) < 0.015) {
            state.velocity = 0;
            if (snap && autoplay === 'off') {
              const step = TAU / count;
              const nearest = Math.round(state.angle / step) * step;
              if (Math.abs(shortestAngleDiff(nearest, state.angle)) > 0.004) {
                state.targetAngle = state.angle + shortestAngleDiff(nearest, state.angle);
              }
            }
          }

          if (!hoverPaused) {
            if (autoplay === 'drift') {
              const driftRadPerSec = (speed * Math.PI) / 180;
              state.angle += dirSign * driftRadPerSec * dt;
            } else if (autoplay === 'step') {
              if (now - state.lastStepTime >= interval * 1000) {
                state.lastStepTime = now;
                const step = TAU / count;
                state.targetAngle = state.angle + dirSign * step;
              }
            }
          }
        }
      }

      // Camera tilt & pointer parallax
      const tiltRad = (resolvedTilt * Math.PI) / 180;
      const px = state.pointerNdcX * parallax * 0.45;
      const py = state.pointerNdcY * parallax * 0.35;

      if (isPanorama) {
        camera.position.set(px * 0.15, py * 0.15, 0);
        camera.lookAt([0, 0, -1]);
      } else {
        const camY = Math.sin(-tiltRad) * state.camDist + py * 1.4;
        const camZ = Math.cos(-tiltRad) * state.camDist;
        camera.position.set(px * 1.8, camY, camZ);
        camera.lookAt([0, 0, 0]);
      }

      // Stretch outward when spinning fast
      const spinStretch = Math.min(Math.abs(state.velocity) * 0.08, 0.85) * stretch;

      // Update each card transform and uniforms
      let frontIdx = 0;
      let maxFrontMetric = -Infinity;

      cards.forEach((card, idx) => {
        const a = card.baseAngle + state.angle;
        const cardDelay = idx * 0.06;
        if (intro !== 'none' && elapsed > cardDelay) {
          card.introProgress = Math.min(1, card.introProgress + dt * 2.4);
        }
        const easeIntro = 1 - Math.pow(1 - card.introProgress, 3);
        const rCurrent =
          intro === 'assemble' ? radius * (1.65 - 0.65 * easeIntro) : radius + spinStretch;
        const yIntroOffset = intro === 'rise' ? (1 - easeIntro) * -1.4 : 0;

        if (isWheel) {
          card.mesh.position.set(0, Math.sin(a) * rCurrent + yIntroOffset, Math.cos(a) * rCurrent);
          card.mesh.rotation.set(-a, 0, 0);
        } else if (isPanorama) {
          card.mesh.position.set(Math.sin(a) * rCurrent, yIntroOffset, -Math.cos(a) * rCurrent);
          card.mesh.rotation.set(0, -a, 0);
        } else {
          card.mesh.position.set(Math.sin(a) * rCurrent, yIntroOffset, Math.cos(a) * rCurrent);
          card.mesh.rotation.set(0, isOrbit ? 0 : a, 0);
        }

        const frontMetric = isPanorama ? Math.cos(a) : Math.cos(a);
        if (frontMetric > maxFrontMetric) {
          maxFrontMetric = frontMetric;
          frontIdx = idx;
        }

        card.program.uniforms.uRadius.value = rCurrent;
        card.program.uniforms.uStretch.value = spinStretch;
        card.program.uniforms.uAlpha.value = easeIntro;
        card.program.uniforms.uFrontZ.value = isPanorama ? -rCurrent : rCurrent - state.camDist;
        card.program.uniforms.uBackZ.value = isPanorama ? rCurrent : -rCurrent - state.camDist;
      });

      if (frontIdx !== state.lastIndex) {
        state.lastIndex = frontIdx;
        setActiveIndex(frontIdx);
        callbacksRef.current.onChange?.(frontIdx);
      }

      renderer.render({ scene, camera });
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      gl.canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      gl.canvas.removeEventListener('wheel', onWheel);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, [
    safeItems,
    preset,
    intro,
    cardWidth,
    aspectRatio,
    gap,
    resolvedCurve,
    resolvedTilt,
    resolvedPerspective,
    autoplay,
    speed,
    interval,
    direction,
    draggable,
    momentum,
    snap,
    pauseOnHover,
    focusOnClick,
    parallax,
    stretch,
    depthFade,
    fadeColor,
    innerShade,
    cornerRadius,
  ]);

  const activeItem = safeItems[activeIndex] || safeItems[0];

  return (
    <div className={`relative w-full flex flex-col select-none ${className}`} style={style}>
      <div
        ref={containerRef}
        className="w-full flex-1 min-h-0 cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'pan-y' }}
      />

      {captions && activeItem && (
        <div className="pt-3 pb-1 flex flex-col items-center text-center px-4 shrink-0">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#A87B2C]">
            <span>{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="text-[#D4CCBC]">/</span>
            <span>{String(safeItems.length).padStart(2, '0')}</span>
          </div>
          {activeItem.title && (
            <h4 className="mt-1 font-serif-display text-lg sm:text-xl font-bold text-[#171717]">
              {activeItem.title}
            </h4>
          )}
          {activeItem.subtitle && (
            <p className="mt-0.5 text-xs sm:text-sm text-[#6B6B6B] max-w-md">
              {activeItem.subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CircularCarousel;
