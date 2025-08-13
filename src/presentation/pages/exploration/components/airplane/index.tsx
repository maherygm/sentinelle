import { useFrame } from "@react-three/fiber";
import {  useRef, useState } from "react";
import { Vector3, Euler } from "three";
import { Model } from "./drone";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

type Direction = "left" | "right" | "straight";
type Movement = { direction: Direction; forward: boolean };

export const Drone = ({direction, forward}:Movement) => {
    const [position, setPosition] = useState(new Vector3(0, 2, 0));
    const [rotation, setRotation] = useState(new Euler(0, 0, 0));

    // États lissés pour la caméra
    const [smoothPosition] = useState(new Vector3(0, 0, 0));
    const [smoothRotation] = useState(new Euler(0, 0, 0));

    const cameraRef = useRef<THREE.PerspectiveCamera>(null!);
    const rotationSpeed = 0.02;
    const moveSpeed = forward ? 0.1 : 0.01;

    useFrame(() => {
        let targetRotationZ = 0;
        let targetRotationY = rotation.y;
        const maxRotationZ = Math.PI / 6;

        if (direction === "left") {
            targetRotationZ = -maxRotationZ;
            targetRotationY += rotationSpeed;
        } else if (direction === "right") {
            targetRotationZ = maxRotationZ;
            targetRotationY -= rotationSpeed;
        }

        // Interpolation rotation
        rotation.z += (targetRotationZ - rotation.z) * 0.05;
        rotation.y = targetRotationY;

        // Déplacement en avant uniquement si "forward" est vrai
        const forwardVector = new Vector3(0, 0, 1).applyEuler(rotation);
        position.add(forwardVector.multiplyScalar(moveSpeed));

        setPosition(position.clone());
        setRotation(rotation.clone());

        // Appliquer le lerp sur la caméra
        smoothPosition.lerp(position, 0.1);
        smoothRotation.set(
            smoothRotation.x + (rotation.x - smoothRotation.x) * 0.1,
            smoothRotation.y + (rotation.y - smoothRotation.y) * 0.1,
            smoothRotation.z + (rotation.z - smoothRotation.z) * 0.1
        );

        if (cameraRef.current) {
            const cameraOffset = new Vector3(0, 2, -7).applyEuler(smoothRotation);
            cameraRef.current.position.copy(smoothPosition.clone().add(cameraOffset));
            cameraRef.current.lookAt(smoothPosition);
        }
    });

    return (
        <>
            <PerspectiveCamera ref={cameraRef} makeDefault fov={45} />
            <Model position={position} rotation={rotation} scale={[0.8, 0.8, 0.8]} />
        </>
    );
};
