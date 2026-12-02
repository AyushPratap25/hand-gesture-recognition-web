# Hand Gesture Recognition

A browser-based hand gesture recognition project built with
**JavaScript**, **Vite**, and **Google MediaPipe Tasks Vision**.

The application uses your webcam to recognise hand gestures in real time
and displays the predicted gesture along with its confidence score.

## Preview

![Hand Gesture Recognition application
preview](src/assets/hand-gesture-recognition-preview.webp)

## Features

-   Real-time webcam input
-   Hand gesture recognition using MediaPipe
-   GPU delegate configured for processing
-   Detection support for up to two hands
-   Displays the predicted gesture and confidence score
-   Minimal interface built with HTML and CSS

## Supported Gestures

The MediaPipe Gesture Recognizer model includes the following predefined
gesture categories:

![Supported hand gestures](src/assets/supported-gestures.webp)

The model can return one of these categories, including `Unknown` /
`None` when the hand pose does not match a recognised gesture. The
current application displays the top prediction for the first detected
hand.

## Technologies Used

-   **HTML** -- page structure
-   **CSS** -- page styling
-   **JavaScript** -- webcam access and application logic
-   **Vite** -- development server and build tool
-   **MediaPipe Tasks Vision** -- hand gesture recognition

## Project Structure

``` text
web-gesture-detection/
├── public/
│   └── models/
│       └── gesture_recognizer.task
├── src/
│   ├── assets/
│   │   ├── hand-gesture-recognition-preview.webp
│   │   └── supported-gestures.webp
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

The `gesture_recognizer.task` model is required by the application.
Place it at `public/models/gesture_recognizer.task`. Vite serves files
in the `public` directory from the site root, so the JavaScript loads it
using `/models/gesture_recognizer.task`.

## Run the Project Locally

Follow these steps to run the project on your computer.

### 1. Install the prerequisites

Install [Node.js](https://nodejs.org/), which includes npm.

Check that they are installed:

``` bash
node -v
npm -v
```

### 2. Clone the repository

``` bash
git clone <repository-url>
cd web-gesture-detection
```

Replace `<repository-url>` with the URL of this GitHub repository. If
your repository has a different name, use that directory name in the
`cd` command.

### 3. Install dependencies

``` bash
npm install
```

This installs the dependencies listed in `package.json`, including Vite
and `@mediapipe/tasks-vision`.

### 4. Check the model file

Make sure the model file is present at:

``` text
public/models/gesture_recognizer.task
```

The application will not be able to initialise the gesture recognizer if
this file is missing or stored at a different path.

### 5. Start the development server

``` bash
npm run dev
```

Vite will display a local development URL in the terminal, usually:

``` text
http://localhost:5173/
```

Open that URL in your browser.

### 6. Allow camera access

When the browser asks for permission to use your camera, select
**Allow**. The webcam feed should then appear, and the application will
display the recognised gesture and its confidence score.

Camera access requires a secure context. `localhost` is suitable for
local development; deployed websites should use HTTPS.

## How It Works
The JavaScript implementation follows these steps:

1.  **Import MediaPipe modules** -- `FilesetResolver` and
    `GestureRecognizer` are imported from `@mediapipe/tasks-vision`.
2.  **Load the vision files** -- MediaPipe's WebAssembly (WASM) files
    are loaded from the jsDelivr CDN.
3.  **Create the gesture recognizer** -- the `gesture_recognizer.task`
    model is loaded, the GPU delegate is selected, the running mode is
    set to `VIDEO`, and the recognizer is configured for up to two
    hands.
4.  **Start the webcam** -- `getUserMedia()` requests access to the
    camera and the video element begins playback.
5.  **Recognise video frames** -- `requestAnimationFrame()` schedules
    the processing loop. Each new available frame is passed to
    `recognizeForVideo()`.
6.  **Show the result** -- the first detected hand's top gesture
    prediction and confidence score are displayed on the webpage.

## Understanding the Results

-   **Detected Gesture** -- displays the predicted gesture category. If
    no gesture prediction is available, the page displays
    `No gesture detected`.
-   **Confidence** -- displays the prediction score as a percentage,
    rounded to one decimal place. It displays `--` when no prediction is
    available.

Although the recognizer is configured to detect up to two hands, the
current JavaScript displays the prediction for the **first detected hand
only**.

## Configuration

The following settings are configured in `src/main.js`:

  -----------------------------------------------------------------------------------
  Setting                 Current value                       Description
  ----------------------- ----------------------------------- -----------------------
  `modelAssetPath`        `/models/gesture_recognizer.task`   Path to the gesture
                                                              recognition model

  `delegate`              `GPU`                               Requests GPU-based
                                                              processing

  `runningMode`           `VIDEO`                             Enables recognition on
                                                              video frames

  `numHands`              `2`                                 Allows detection of up
                                                              to two hands
  -----------------------------------------------------------------------------------

The WASM files are currently loaded from the MediaPipe Tasks Vision
`1.2.3` CDN path. If you change the package version, make sure the CDN
WASM version is compatible.

## Troubleshooting

  ------------------------------------------------------------------------------
  Problem                             What to check
  ----------------------------------- ------------------------------------------
  Webcam does not start               Check browser camera permissions and make
                                      sure another application is not using the
                                      camera.

  Gesture recognizer fails to load    Confirm that `gesture_recognizer.task`
                                      exists at
                                      `public/models/gesture_recognizer.task`.

  MediaPipe package cannot be found   Run `npm install` from the project
                                      directory.

  `npm run dev` does not work         Check that you are in the project
                                      directory and that `package.json` contains
                                      a `dev` script.

  GPU initialisation fails            The current code requests the GPU
                                      delegate. GPU support depends on the
                                      browser and device; using the CPU delegate
                                      may be necessary on unsupported systems.
  ------------------------------------------------------------------------------

## Production Build

To create an optimised production build, run:

``` bash
npm run build
```

Vite writes the generated files to the `dist/` directory.

To preview the production build locally, run:

``` bash
npm run preview
```

## References

-   [MediaPipe Gesture Recognizer --
    Overview](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer)
-   [MediaPipe Gesture Recognizer -- Web and
    JavaScript](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer/web_js)
-   [MediaPipe Web Setup
    Guide](https://ai.google.dev/edge/mediapipe/solutions/setup_web)
-   [Vite Documentation](https://vite.dev/)
-   [Node.js](https://nodejs.org/)

## Usage

Feel free to explore the project and use it as a reference while learning or working on something of your own. If you find it useful, I'd appreciate a mention or a link back to this repository!

I've also tried to add comments wherever possible to make the code easier to follow and understand.

## Acknowledgements

- [Google MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer) for the Gesture Recognizer technology.
- [MediaPipe Tasks Vision](https://www.npmjs.com/package/@mediapipe/tasks-vision) for the JavaScript package.
