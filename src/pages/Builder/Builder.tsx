import { Canvas } from "@react-three/fiber";
import styles from "./Builder.module.scss";
import { CameraControls, Grid, OrbitControls } from "@react-three/drei";
import Tools from "../../components/Tools/Tools";
import { useRef } from "react";

const Builder = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedExtensions = ["dxf", "pdf", "png", "jpg", "jpeg"];

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !allowedExtensions.includes(extension)) {
      alert("Unsupported file format");
      return;
    }

    console.log("Uploaded blueprint:", file);

    const reader = new FileReader();

    reader.onload = () => {
      const data = reader.result;
      console.log("Blueprint data:", data);
    };

    reader.readAsArrayBuffer(file); // better for CAD files
  };

  return (
    <div className={styles["builder-container"]}>
      <Tools />

      <div className={styles["layout-upload-container"]}>
        <input
          type="file"
          ref={fileInputRef}
          accept=".dxf,.pdf,.png,.jpg,.jpeg"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <button onClick={handleClick}>Upload Blueprint</button>
      </div>

      <Canvas
        camera={{ position: [15, 15, 15], fov: 50 }}
        style={{ background: "#f3f4f6" }}
      >
        <ambientLight intensity={0.8} />
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry />
          <meshStandardMaterial color="orange" />
        </mesh>
        {/* Plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#e5e7eb" visible={false} />
        </mesh>
        {/* Grid */}
        <Grid
          position={[0, 0.01, 0]}
          infiniteGrid
          cellSize={1}
          sectionSize={5}
          cellThickness={0.5}
          sectionThickness={1}
          cellColor="#cbd5e1"
          sectionColor="#94a3b8"
          fadeDistance={100}
          fadeStrength={1}
        />
        <CameraControls
          makeDefault
          dollyToCursor
          infinityDolly
          minDistance={1}
          maxDistance={500}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.5}
        />{" "}
      </Canvas>
    </div>
  );
};

export default Builder;
