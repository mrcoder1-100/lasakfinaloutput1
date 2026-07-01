import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';

function ElegantGyroscope({ scrollProgress }) {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const coreRef = useRef();
  const groupRef = useRef();

  useFrame((state, delta) => {
    // Continuous idle rotation
    ring1Ref.current.rotation.x += delta * 0.1;
    ring1Ref.current.rotation.y += delta * 0.05;
    
    ring2Ref.current.rotation.y -= delta * 0.15;
    ring2Ref.current.rotation.z += delta * 0.1;

    ring3Ref.current.rotation.x -= delta * 0.08;
    ring3Ref.current.rotation.z -= delta * 0.12;

    coreRef.current.rotation.y += delta * 0.2;
    coreRef.current.rotation.x += delta * 0.2;

    // Scroll-driven interactive rotation
    if (scrollProgress) {
      const scrollValue = scrollProgress.get();
      // Rotate the entire group aggressively based on scroll position
      groupRef.current.rotation.y = scrollValue * Math.PI * 2; // 360 degree spin on scroll
      groupRef.current.rotation.x = scrollValue * Math.PI * 0.5;
      
      // Scale it up slightly as you scroll down
      const targetScale = 1.3 + (scrollValue * 0.5);
      groupRef.current.scale.set(targetScale, targetScale, targetScale);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1.5}>
      <group ref={groupRef} scale={1.3}>
        {/* Outer Ring - Deep Blue */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.5, 0.03, 32, 100]} />
          <meshStandardMaterial color="#0a4d8c" roughness={0.2} metalness={0.8} />
        </mesh>
        
        {/* Middle Ring - Cyan */}
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.0, 0.04, 32, 100]} />
          <meshStandardMaterial color="#2cb1db" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Inner Ring - Red Accent */}
        <mesh ref={ring3Ref}>
          <torusGeometry args={[1.5, 0.03, 32, 100]} />
          <meshStandardMaterial color="#e12d31" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Elegant Abstract Core (Icosahedron) */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial color="#0a4d8c" wireframe transparent opacity={0.3} />
        </mesh>
        
        {/* Solid Inner Core */}
        <mesh>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene({ scrollProgress }) {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        {/* White / Light Gray Background from PDF theme */}
        <color attach="background" args={['#f4f7fb']} />
        
        {/* Soft elegant lighting for a white background */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={1.5} color="#2cb1db" />
        
        {/* Nice floor shadow to ground the object in the light theme - optimized for performance */}
        <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={10} blur={1} resolution={256} far={4} color="#0a4d8c" />
        
        <Environment preset="city" />
        <ElegantGyroscope scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
