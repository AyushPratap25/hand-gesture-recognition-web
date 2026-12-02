// This file handles hand landmark visualization through the
// updateHandLandmarks() function called in main.js.


// Colors used for hand landmark visualization.
const POINT_COLOR = "white";
const LINE_COLOR = "#3B82F6";

// Connections between the 21 hand landmarks
// Each pair represents two points that should be connected
const HAND_CONNECTIONS = [
    // Thumb
    [0, 1], [1, 2], [2, 3], [3, 4],
    // Index finger
    [0, 5], [5, 6], [6, 7], [7, 8],
    // Middle finger
    [0, 9], [9, 10], [10, 11], [11, 12],
    // Ring finger
    [0, 13], [13, 14], [14, 15], [15, 16],
    // Pinky finger
    [0, 17], [17, 18], [18, 19], [19, 20],
    // Palm connections
    [5, 9], [9, 13], [13, 17]
];


// Draws the connections and landmark points for one hand.
export function drawHandLandmarks(ctx, landmarks, canvas) {

    // Set the appearance of connecting lines.
    ctx.strokeStyle = LINE_COLOR;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    // Draw connections between landmarks.
    HAND_CONNECTIONS.forEach(([start, end]) => {

        // Convert normalized coordinates into canvas coordinates.
        const x1 = landmarks[start].x * canvas.width;
        const y1 = landmarks[start].y * canvas.height;

        const x2 = landmarks[end].x * canvas.width;
        const y2 = landmarks[end].y * canvas.height;

        // Draw a line between the two points.
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    });


    // Draw a circle at each landmark position.
    landmarks.forEach((landmark) => {

        const x = landmark.x * canvas.width;
        const y = landmark.y * canvas.height;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);

        ctx.fillStyle = POINT_COLOR;
        ctx.fill();
    });
}

// Updates the canvas and draws all detected hand landmarks.
export function updateHandLandmarks(ctx, video, canvas, result) {

    // Ensure webcam dimensions are available.
    if (video.videoWidth === 0 || video.videoHeight === 0) return;

    // Match canvas resolution with webcam resolution.
    if (
        canvas.width !== video.videoWidth ||
        canvas.height !== video.videoHeight
    ) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
    }

    // Clear the previous frame.
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw landmarks for each detected hand.
    if (result.landmarks) {
        result.landmarks.forEach((landmarks) => {
            drawHandLandmarks(ctx, landmarks, canvas);
        });
    }
}
