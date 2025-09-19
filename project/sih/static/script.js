let videoStream;

function startCamera() {
    const video = document.getElementById('video');
    const snapBtn = document.getElementById('snapBtn');

    video.style.display = 'block';
    snapBtn.style.display = 'inline-block';

    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            videoStream = stream;
            video.srcObject = stream;
        })
        .catch(err => {
            alert('Could not access camera: ' + err);
        });
}

function takeSnapshot() {
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const capturedImageInput = document.getElementById('capturedImage');

    canvas.style.display = 'block';
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataURL = canvas.toDataURL('image/png');
    capturedImageInput.value = imageDataURL;

    alert('Photo captured! Now submit the form to upload.');
}

// Function to plot Histogram and Scatter Plot
function plotCharts(histogramData, scatterData) {
    new Chart(document.getElementById('histogramChart'), {
        type: 'bar',
        data: {
            labels: histogramData.map((_, i) => `Bin ${i + 1}`),
            datasets: [{
                label: 'Histogram',
                data: histogramData,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    new Chart(document.getElementById('scatterChart'), {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Scatter Data',
                data: scatterData.map(pair => ({ x: pair[0], y: pair[1] })),
                backgroundColor: 'rgba(255, 99, 132, 0.6)'
            }]
        },
        options: {
            scales: {
                x: { type: 'linear', position: 'bottom', title: { display: true, text: 'X Axis' } },
                y: { title: { display: true, text: 'Y Axis' } }
            }
        }
    });
}
