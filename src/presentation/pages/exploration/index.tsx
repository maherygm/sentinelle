import { useMemo } from "react"
import { Canvas,useLoader } from "@react-three/fiber"
import { Environment, Plane } from "@react-three/drei"
import { Canvas, useLoader } from "@react-three/fiber"
import { useMemo } from "react"
import * as Three from "three"
import { Drone } from "./components/airplane"
import useAirplaneControls from "./hooks/useControl"
import "./style.scss"



function Exploration3D(){
    const { direction, forward } = useAirplaneControls()
    return(
        <div className="explore-world">
            <Canvas>
                <Environment files="/hdr/forest.hdr"/>
                <Drone direction={direction} forward={forward}/>
                <Plane position={[0, 0, 0]} rotation={[-Math.PI * 0.5, 0, 0]} args={[45, 30]}>
                    <meshStandardMaterial color="#ffffff" side={Three.DoubleSide}/>
                </Plane>
                <RandomCubes />
            </Canvas>
        </div>
    )
}

type SkySphereProps = {
    size: number;
    texture: string;
};

function SkySphere({ size, texture }: SkySphereProps) {
    const loadedTexture = useLoader(Three.TextureLoader, texture);
    return (
        <mesh>
            <sphereGeometry args={[50, size, size]} />
            <meshBasicMaterial map={loadedTexture} side={Three.DoubleSide} />
        </mesh>
    );
}

export default Exploration3D

function RandomCubes({ count = 10 }) {
    const cubes = useMemo(() => {
        return Array.from({ length: count }, () => ({
            position: [
                (Math.random() - 0.5) * 20,
                0,
                (Math.random() - 0.5) * 15,
            ] as [number, number, number],
            scale: [
                Math.random() * 2 + 0.5,
                Math.random() * 2 + 0.5,
                Math.random() * 2 + 0.5,
            ] as [number, number, number],
            color: new Three.Color(Math.random(), Math.random(), Math.random()),
        }));
    }, [count]);

    return (
        <>
            {cubes.map((cube, index) => (
                <mesh key={index} position={cube.position} scale={cube.scale}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color={cube.color} />
                </mesh>
            ))}
        </>
    );
}