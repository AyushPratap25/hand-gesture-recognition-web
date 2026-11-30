
import {
    FilesetResolver,
    GestureRecognizer
} from "@mediapipe/tasks-vision";

// Load MediaPipe WASM files
const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm"
);

// Initialize Gesture Recognizer
const gestureRecognizer = await GestureRecognizer.createFromOptions(vision, {
    baseOptions: {
        modelAssetPath: "/models/gesture_recognizer.task",
        delegate: "GPU"
    },
    runningMode: "VIDEO",
    numHands: 2
});

// Get webcam element
const video = document.getElementById("webcam");

// Access webcam
video.srcObject = await navigator.mediaDevices.getUserMedia({
    video: true
});

await video.play();

let lastVideoTime = -1;

// Process webcam frames
function renderLoop() {

    if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {

        lastVideoTime = video.currentTime;

        const result = gestureRecognizer.recognizeForVideo(
            video,
            performance.now()
        );

        console.log(result.gestures, result.landmarks);

        const gesture = result.gestures[0]?.[0]?.categoryName;

        document.getElementById("gesture-result").textContent =
            gesture || "No gesture detected";

    }

    requestAnimationFrame(renderLoop);
}

renderLoop();
