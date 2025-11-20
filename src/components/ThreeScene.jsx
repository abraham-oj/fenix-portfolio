import React, { useRef, useEffect } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.002); // Niebla negra

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio); // Mejor calidad
    mountRef.current.appendChild(renderer.domElement);

    // --- CREACIÓN DE NODOS (CIRCUITOS) ---
    const particleCount = 300; // Cantidad de nodos
    const particlesGeometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 150; // Esparcirlos más
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(posArray, 3)
    );
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.7,
      color: 0x4e75ff, // Azul base
      transparent: true,
      opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );
    scene.add(particlesMesh);

    // --- LÍNEAS CONECTORAS (NEURONAS) ---
    // Nota: Las líneas se calculan en tiempo real en sistemas complejos,
    // pero para rendimiento web usaremos un objeto LineSegments estático que rota.
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xbc13fe,
      transparent: true,
      opacity: 0.15,
    });
    const linesGeometry = new THREE.BufferGeometry();
    // Conectamos algunos puntos aleatorios para simular circuitos
    const linePositions = [];
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dist = Math.sqrt(
          Math.pow(posArray[i * 3] - posArray[j * 3], 2) +
            Math.pow(posArray[i * 3 + 1] - posArray[j * 3 + 1], 2) +
            Math.pow(posArray[i * 3 + 2] - posArray[j * 3 + 2], 2)
        );
        if (dist < 15) {
          // Si están cerca, conectar
          linePositions.push(
            posArray[i * 3],
            posArray[i * 3 + 1],
            posArray[i * 3 + 2],
            posArray[j * 3],
            posArray[j * 3 + 1],
            posArray[j * 3 + 2]
          );
        }
      }
    }
    linesGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const linesMesh = new THREE.LineSegments(linesGeometry, lineMaterial);
    scene.add(linesMesh);

    // --- ANIMACIÓN ---
    const animate = () => {
      requestAnimationFrame(animate);

      // Rotación lenta de todo el sistema
      particlesMesh.rotation.y += 0.001;
      particlesMesh.rotation.x += 0.0005;
      linesMesh.rotation.y += 0.001;
      linesMesh.rotation.x += 0.0005;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1,
        background:
          "radial-gradient(circle at center, #0a0a12 0%, #000000 100%)",
      }}
    />
  );
}
