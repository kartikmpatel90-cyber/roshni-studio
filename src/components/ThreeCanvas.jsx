import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeCanvas = ({ darkMode }) => {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Dimensions
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 25;
    camera.position.y = 8;
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Geometry - Grid of Particles
    const particleCount = 2500;
    const countX = 50;
    const countY = 50;
    const spacing = 1.2;

    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    let idx = 0;
    for (let x = 0; x < countX; x++) {
      for (let y = 0; y < countY; y++) {
        // Center the grid
        positions[idx] = (x - countX / 2) * spacing;
        positions[idx + 1] = 0;
        positions[idx + 2] = (y - countY / 2) * spacing;

        scales[x * countY + y] = 1;
        idx += 3;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Particle Shader / Material
    // Create a beautiful circular glow texture canvas
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);
    const particleTexture = new THREE.CanvasTexture(canvas);

    // Dynamic color depending on dark mode
    const getParticleColor = () => {
      return darkMode ? new THREE.Color('#D4AF37') : new THREE.Color('#B76E79');
    };

    const material = new THREE.PointsMaterial({
      size: 0.35,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: getParticleColor()
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event) => {
      targetMouseX = (event.clientX - window.innerWidth / 2) * 0.05;
      targetMouseY = (event.clientY - window.innerHeight / 2) * 0.05;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime() * 0.8;
      const positions = geometry.attributes.position.array;
      const scales = geometry.attributes.scale.array;

      // Update particle positions (waves)
      let idx = 0;
      for (let x = 0; x < countX; x++) {
        for (let y = 0; y < countY; y++) {
          // Double sine wave patterns for gorgeous flowing movement
          const wave1 = Math.sin((x * 0.15) + time) * 2;
          const wave2 = Math.cos((y * 0.15) + time * 1.2) * 1.5;
          const wave3 = Math.sin(((x + y) * 0.08) + time * 0.5) * 1.8;

          positions[idx + 1] = wave1 + wave2 + wave3; // Set Y value
          scales[x * countY + y] = (Math.sin((x * 0.1) + time) + 1.2) * 0.4 + (Math.cos((y * 0.1) + time * 1.5) + 1.2) * 0.4;

          idx += 3;
        }
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.scale.needsUpdate = true;

      // Smooth mouse easing for camera
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      particles.rotation.y = mouseX * 0.02;
      particles.rotation.x = mouseY * 0.01;
      
      // Gentle automatic rotation
      particles.rotation.z = time * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
      }

      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
    };
  }, [darkMode]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0" 
      style={{ overflow: 'hidden' }}
    />
  );
};

export default ThreeCanvas;
