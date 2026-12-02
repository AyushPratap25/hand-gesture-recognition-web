// Import the required classes form the MediaPipe 
import {
    FilesetResolver,
    GestureRecognizer
} from "@mediapipe/tasks-vision";

// Import hand landmark visualization functions.
import { updateHandLandmarks } from "./utils/handLandmarks.js";

// Load MediaPipe WASM files required for vision processing 
const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm"
);

// Initialize Gesture Recognizer
const gestureRecognizer = await GestureRecognizer.createFromOptions(vision, {
    baseOptions: {
        // Model path relative to the Vite base URL
        modelAssetPath: `${import.meta.env.BASE_URL}models/gesture_recognizer.task`, // Supports both local development and GitHub Pages deployment
        delegate: "GPU" // Use GPU for processing 
    },
    runningMode: "VIDEO", // Process continuous video frames 
    numHands: 2 // Number of hands to be detected 
});

// Get the webcam video element
const video = document.getElementById("webcam");

// Get the canvas element for drawing hand landmarks.
const canvas = document.getElementById("output-canvas");

// Get the 2D drawing context of the canvas
const ctx = canvas.getContext("2d");

// Access webcam
video.srcObject = await navigator.mediaDevices.getUserMedia({
    video: true // Request camera access
});

// Start webcam playback
await video.play();

// Store the timestamp of the last processed video frame
let lastVideoTime = -1;

// Process webcam frames
function renderLoop() {
    // Check if video data available and new frame has arrived
    if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {

        // Update the timestamp of the last processed frame 
        lastVideoTime = video.currentTime;

        // Perform gesture recognition on the current video frame 
        const result = gestureRecognizer.recognizeForVideo(
            video,
            performance.now() // Current timestamp in milliseconds
        );

        // Update hand landmark visualization.
        updateHandLandmarks(ctx, video, canvas, result);

        // console.log(result.gestures, result.landmarks);

        // Gesture prediction for the first hand
        const prediction = result.gestures[0]?.[0];
        // Extract the predicted gesture category and its confidence score 
        const gesture = prediction?.categoryName.replaceAll("_", " ");
        const confidence = prediction? (prediction.score * 100).toFixed(1) + "%" : "--";

        // Display the detected gesture on the webpage 
        document.getElementById("gesture-result").textContent =
            gesture || "No gesture detected";
        // Display confidence result on the webpage
        document.getElementById("confidence-result").textContent = 
            `${confidence}`;

    }

    requestAnimationFrame(renderLoop); // Schedule the next frame 
}

// Start the processing loop
renderLoop();
