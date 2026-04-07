import { Environment, Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Phone, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// Fallback 3D food using primitive geometry when model unavailable
function FoodPrimitive() {
  const groupRef = useRef<THREE.Group>(null);
  const plateRef = useRef<THREE.Mesh>(null);
  const chickenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.35;
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.08;
    }
    if (chickenRef.current) {
      chickenRef.current.rotation.z = Math.sin(t * 0.4) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Plate */}
      <mesh ref={plateRef} position={[0, -0.3, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.6, 1.5, 0.1, 64]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.7} />
      </mesh>
      {/* Plate rim gold */}
      <mesh position={[0, -0.26, 0]}>
        <torusGeometry args={[1.55, 0.04, 16, 100]} />
        <meshStandardMaterial
          color="#b8860b"
          roughness={0.1}
          metalness={0.9}
          emissive="#b8860b"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Chicken body - main */}
      <mesh ref={chickenRef} position={[0, 0.18, 0]} castShadow>
        <sphereGeometry args={[0.72, 32, 24]} />
        <meshStandardMaterial
          color="#b5520c"
          roughness={0.6}
          metalness={0.05}
        />
      </mesh>
      {/* Chicken body - darker texture overlay */}
      <mesh position={[0, 0.15, 0.1]}>
        <sphereGeometry args={[0.68, 16, 12]} />
        <meshStandardMaterial
          color="#8b3a08"
          roughness={0.8}
          metalness={0.0}
          transparent
          opacity={0.5}
        />
      </mesh>
      {/* Drumstick 1 */}
      <mesh
        position={[0.55, -0.05, 0.3]}
        rotation={[0.4, 0.3, -0.5]}
        castShadow
      >
        <capsuleGeometry args={[0.14, 0.5, 8, 16]} />
        <meshStandardMaterial color="#9c4208" roughness={0.7} />
      </mesh>
      {/* Drumstick 2 */}
      <mesh
        position={[-0.55, -0.05, 0.3]}
        rotation={[0.4, -0.3, 0.5]}
        castShadow
      >
        <capsuleGeometry args={[0.14, 0.5, 8, 16]} />
        <meshStandardMaterial color="#9c4208" roughness={0.7} />
      </mesh>
      {/* Garnish - lemon slice */}
      <mesh position={[0.9, -0.22, 0.6]} rotation={[-Math.PI / 2, 0, 0.3]}>
        <cylinderGeometry args={[0.18, 0.18, 0.04, 32]} />
        <meshStandardMaterial color="#e8d44d" roughness={0.4} />
      </mesh>
      {/* Garnish - herb leaf */}
      <mesh position={[-0.85, -0.2, 0.55]} rotation={[-Math.PI / 2, 0, -0.5]}>
        <planeGeometry args={[0.3, 0.2]} />
        <meshStandardMaterial
          color="#2d6a1c"
          roughness={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Spice dust particles */}
      {(["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7"] as const).map(
        (id, i) => (
          <mesh
            key={id}
            position={[
              Math.cos((i / 8) * Math.PI * 2) * 1.1,
              -0.24,
              Math.sin((i / 8) * Math.PI * 2) * 1.1,
            ]}
          >
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#c9730a" : "#8b0000"}
              roughness={0.9}
            />
          </mesh>
        ),
      )}
    </group>
  );
}

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 3.5], fov: 45 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[3, 5, 3]}
        intensity={2}
        castShadow
        color="#ffd700"
      />
      <pointLight position={[-2, 2, 2]} intensity={1.5} color="#ff6600" />
      <pointLight position={[2, -1, 2]} intensity={0.8} color="#8b0000" />
      <spotLight
        position={[0, 4, 0]}
        angle={0.4}
        penumbra={0.5}
        intensity={2}
        color="#ffe8a0"
        castShadow
      />
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <FoodPrimitive />
      </Float>
      <Environment preset="night" />
    </Canvas>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
      data-ocid="hero-section"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 60% 50%, oklch(0.42 0.18 32 / 0.18) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 30% 50%, oklch(0.68 0.2 73 / 0.06) 0%, transparent 60%)",
        }}
      />

      {/* Corner ornaments */}
      <div className="absolute top-24 left-8 text-gold/20 text-4xl font-display select-none pointer-events-none">
        ❧
      </div>
      <div className="absolute top-24 right-8 text-gold/20 text-4xl font-display select-none pointer-events-none">
        ❧
      </div>

      <div className="container mx-auto px-6 pt-24 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="h-px w-12 bg-gold/60" />
            <span className="font-body text-xs tracking-[0.35em] uppercase text-gold/80">
              Est. Since Day One
            </span>
            <div className="h-px w-12 bg-gold/60" />
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-5xl md:text-6xl xl:text-7xl leading-[1.05] text-cream"
          >
            The Art of <span className="text-gold italic">Non-Veg</span>
            <br />
            Cuisine
          </motion.h1>

          {/* Ornament */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="ornament-line w-48 origin-left"
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-md"
          >
            Embark on a culinary journey defined by rich flavors, tradition, and
            royal indulgence. Experience the authentic taste of premium
            non-vegetarian delicacies.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero-cta-order"
              className="group relative flex items-center justify-center gap-2 border border-gold text-gold text-sm tracking-[0.25em] uppercase px-8 py-3.5 overflow-hidden transition-smooth hover:text-accent-foreground animate-glow-pulse"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <span className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
              <ShoppingBag
                size={15}
                className="relative z-10 transition-smooth"
              />
              <span className="relative z-10">📦 Order Now</span>
            </a>

            <a
              href="tel:+91XXXXXXXXXX"
              data-ocid="hero-cta-contact"
              className="flex items-center justify-center gap-2 border border-border text-muted-foreground hover:border-gold/50 hover:text-gold text-sm tracking-[0.2em] uppercase px-8 py-3.5 transition-smooth"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Phone size={15} />
              <span>Contact Us</span>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="flex gap-8 mt-4 pt-6 border-t border-border"
          >
            {[
              { value: "25+", label: "Signature Dishes" },
              { value: "100%", label: "Fresh Daily" },
              { value: "Royal", label: "Experience" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-display text-2xl text-gold">
                  {stat.value}
                </span>
                <span className="font-body text-[11px] tracking-widest uppercase text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="order-1 lg:order-2 relative"
          style={{ height: "480px" }}
          data-ocid="hero-3d-canvas"
        >
          {/* Glow ring behind canvas */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 55% 55% at 50% 50%, oklch(0.42 0.18 32 / 0.35) 0%, oklch(0.68 0.2 73 / 0.08) 50%, transparent 80%)",
            }}
          />
          <HeroCanvas />

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="absolute bottom-8 right-4 bg-card border border-gold/30 px-4 py-2 backdrop-blur-sm"
          >
            <span className="font-body text-xs tracking-widest uppercase text-gold">
              ✦ Signature Recipe
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-px h-8 bg-gradient-to-b from-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
