import React, { useEffect, useRef } from 'react';
import "./style.scss"

declare global {
  interface Window {
    Hands: any;
    Camera: any;
    drawConnectors: any;
    drawLandmarks: any;
    HAND_CONNECTIONS: any;
  }
}

interface HandPositionDetectionProps {
  onPositionChange: (position: "left" | "right" | "straight") => void;
}

const HandPositionDetection: React.FC<HandPositionDetectionProps> = ({ onPositionChange }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    const canvasElement = canvasRef.current;
    const canvasCtx = canvasElement?.getContext('2d');

    if (videoElement && canvasElement && canvasCtx) {
      const hands = new window.Hands({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5,
      });

      function detectHandPosition(landmarks: any[], canvasWidth: number): "left" | "right" | "straight" {
        const wrist = landmarks[0];
        const x = wrist.x * canvasWidth;

        if (368.20594787597656 < x && x <= 431.4531707763672) {
          return 'straight';
        } else if (480 < x && x <= 615.129508972168) {
          return 'right';
        } else {
          return 'left';
        }
      }

      hands.onResults((results: any) => {
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;

        canvasCtx.save();
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
        canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          for (const landmarks of results.multiHandLandmarks) {
            window.drawConnectors(canvasCtx, landmarks, window.HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 5 });
            window.drawLandmarks(canvasCtx, landmarks, { color: '#FF0000', lineWidth: 2 });

            const position = detectHandPosition(landmarks, canvasElement.width);
            onPositionChange(position);

            canvasCtx.font = '30px Arial';
            canvasCtx.fillStyle = 'blue';
            canvasCtx.fillText(position, 10, 50);
          }
        }

        canvasCtx.restore();
      });

      const camera = new window.Camera(videoElement, {
        onFrame: async () => {
          await hands.send({ image: videoElement });
        },
        width: 640,
        height: 480,
      });

      camera.start();
    }
  }, [onPositionChange]);

  return (
    <div className='direction-detector'>
      <video ref={videoRef} style={{ display: 'none' }} autoPlay playsInline />
      <canvas ref={canvasRef} />
    </div>
  );
};

export default HandPositionDetection;
