import { useState, useEffect } from "react";

type Direction = "left" | "right" | "straight";
type Movement = { direction: Direction; forward: boolean };

const useAirplaneControls = (): Movement => {
    const [movement, setMovement] = useState<Movement>({ direction: "straight", forward: false });

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            setMovement((prev) => {
                let newDirection = prev.direction;
                let newForward = prev.forward;

                if (event.key === "ArrowLeft" || event.key === "a") newDirection = "left";
                else if (event.key === "ArrowRight" || event.key === "d") newDirection = "right";

                if (event.key === "ArrowUp" || event.key === "w") newForward = true;

                return { direction: newDirection, forward: newForward };
            });
        };

        const handleKeyUp = (event: KeyboardEvent) => {
            setMovement((prev) => {
                let newDirection = prev.direction;
                let newForward = prev.forward;

                if (["ArrowLeft", "ArrowRight", "a", "d"].includes(event.key)) newDirection = "straight";
                if (["ArrowUp", "w"].includes(event.key)) newForward = false;

                return { direction: newDirection, forward: newForward };
            });
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, []);

    useEffect(() => {
        let touchStartX = 0;
        let touchStartY = 0;

        const handleTouchStart = (event: TouchEvent) => {
            const touch = event.touches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
        };

        const handleTouchMove = (event: TouchEvent) => {
            const touch = event.touches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;

            setMovement({
                direction: deltaX > 30 ? "right" : deltaX < -30 ? "left" : "straight",
                forward: deltaY < -30,
            });
        };

        const handleTouchEnd = () => {
            setMovement({ direction: "straight", forward: false });
        };

        window.addEventListener("touchstart", handleTouchStart);
        window.addEventListener("touchmove", handleTouchMove);
        window.addEventListener("touchend", handleTouchEnd);

        return () => {
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", handleTouchEnd);
        };
    }, []);

    return movement;
};

export default useAirplaneControls;
