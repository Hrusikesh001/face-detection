// const video = document.getElementById('video')

// Promise.all([
//     faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
//     faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
//     faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
//     faceapi.nets.faceExpressionNet.loadFromUri('/models')
// ]).then(startVideo)

// function startVideo() {
//     navigator.getUserMedia(
//         { video: {} },
//         stream => video.srcObject = stream,
//         err => console.error(err)
//     )
// }

// video.addEventListener('play', () => {
//     const canvas = faceapi.createCanvasFromMedia(video)
//     document.body.append(canvas)
//     const displaySize = { width: video.width, height: video.height }
//     faceapi.matchDimensions(canvas, displaySize)
//     setInterval(async () => {
//         const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceExpressions()
//         const resizedDetections = faceapi.resizeResults(detections, displaySize)
//         canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
//         faceapi.draw.drawDetections(canvas, resizedDetections)
//         faceapi.draw.drawFaceLandmarks(canvas, resizedDetections)
//         faceapi.draw.drawFaceExpressions(canvas, resizedDetections)
//     }, 100)
// })




//aithi if any person infront of you the the camera detect the person and tell the voice assistant your face emotion like you are happy,sad,angry,neutral etc

// Importing and loading face-api.js models
// const video = document.getElementById('video');

// Promise.all([
//     faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
//     faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
//     faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
//     faceapi.nets.faceExpressionNet.loadFromUri('/models')
// ]).then(startVideo);

// function startVideo() {
//     navigator.getUserMedia(
//         { video: {} },
//         stream => video.srcObject = stream,
//         err => console.error(err)
//     );
// }

// // Voice assistant setup
// const synth = window.speechSynthesis;
// function speak(message) {
//     const utterance = new SpeechSynthesisUtterance(message);
//     synth.speak(utterance);
// }

// // Start face detection and add voice feedback
// video.addEventListener('play', () => {
//     const canvas = faceapi.createCanvasFromMedia(video);
//     document.body.append(canvas);
//     const displaySize = { width: video.width, height: video.height };
//     faceapi.matchDimensions(canvas, displaySize);

//     setInterval(async () => {
//         const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
//             .withFaceLandmarks()
//             .withFaceExpressions();

//         const resizedDetections = faceapi.resizeResults(detections, displaySize);
//         canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
//         faceapi.draw.drawDetections(canvas, resizedDetections);
//         faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
//         faceapi.draw.drawFaceExpressions(canvas, resizedDetections);

//         if (detections.length > 0) {
//             const expressions = detections[0].expressions;
//             const highestExpression = Object.keys(expressions).reduce((a, b) =>
//                 expressions[a] > expressions[b] ? a : b
//             );

//             // Voice feedback based on detected expression
//             const message = `I see you are ${highestExpression}.`;
//             speak(message);
//         }
//     }, 1000); // Update every second
// });



//jadi camera agare gote person achi ta phone detect kariba and kahiba ki tama agare gote person achii certain distance 
// Importing and loading face-api.js models
const video = document.getElementById('video');

Promise.all([
    faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
    faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
    faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
    faceapi.nets.faceExpressionNet.loadFromUri('/models')
]).then(startVideo);

function startVideo() {
    navigator.getUserMedia(
        { video: {} },
        stream => video.srcObject = stream,
        err => console.error(err)
    );
}

// Voice assistant setup
const synth = window.speechSynthesis;
function speak(message) {
    const utterance = new SpeechSynthesisUtterance(message);
    synth.speak(utterance);
}

// Estimate distance based on face size
function estimateDistance(boundingBox) {
    const referenceWidth = 100; // Adjust based on a known face width at a specific distance
    const referenceDistance = 50; // Known distance in cm for referenceWidth

    const faceWidth = boundingBox.width; // Width of the detected face
    const distance = (referenceWidth / faceWidth) * referenceDistance;
    return Math.round(distance); // Return distance in cm
}

// Start face detection and add voice feedback
video.addEventListener('play', () => {
    const canvas = faceapi.createCanvasFromMedia(video);
    document.body.append(canvas);
    const displaySize = { width: video.width, height: video.height };
    faceapi.matchDimensions(canvas, displaySize);

    let lastSpokenTime = 0;

    setInterval(async () => {
        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceExpressions();

        const resizedDetections = faceapi.resizeResults(detections, displaySize);
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
        faceapi.draw.drawDetections(canvas, resizedDetections);
        faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);

        if (detections.length > 0) {
            const boundingBox = detections[0].detection.box;
            const distance = estimateDistance(boundingBox);

            const currentTime = Date.now();
            
              if (currentTime - lastSpokenTime > 10000) { // Speak every 1 seconds
                speak(`There is a person in front of you, approximately ${distance} centimeters away.`);
                 lastSpokenTime = currentTime;
             }
        } else {
            const currentTime = Date.now();
            if (currentTime - lastSpokenTime > 2000) { // Speak every 2 seconds if no person is detected
                 speak("No person detected in front of you.");
                 lastSpokenTime = currentTime;
            
             } 
        }
    }, 500); // Update every 500ms
});
