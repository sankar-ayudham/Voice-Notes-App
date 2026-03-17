let mediaRecorder;
let audioChunks = [];
let isRecording = false;

const recordBtn = document.getElementById('recordBtn');
const statusDisplay = document.getElementById('status');
const transcriptDisplay = document.getElementById('transcriptDisplay');
const balanceDisplay = document.getElementById('balance');


async function fetchBalance() {
    try {
        const res = await fetch('/api/balance');
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        balanceDisplay.textContent = data.balance !== undefined ? data.balance.toFixed(2) : '0.00';
    } catch (err) {
        balanceDisplay.textContent = 'Error';
        console.error('Wallet Error:', err);
    }
}

fetchBalance();


recordBtn.addEventListener('click', async () => {
    if (!isRecording) {
        await startRecording();
    } else {
        stopRecording();
    }
});


async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) audioChunks.push(e.data);
        };

        // Trigger transcription when recording stops
        mediaRecorder.onstop = sendAudioForTranscription;
        
        mediaRecorder.start();
        isRecording = true;
        
        // Update UI
        recordBtn.textContent = 'Stop Recording';
        recordBtn.className = 'stop-btn';
        statusDisplay.textContent = 'Recording active...';
        transcriptDisplay.textContent = 'Listening...';
        
    } catch (err) {
        alert('Microphone access denied. Please allow microphone permissions.');
        console.error('Mic Error:', err);
    }
}

function stopRecording() {
    mediaRecorder.stop();
    
    // Stop tracks to release microphone hardware access
    mediaRecorder.stream.getTracks().forEach(track => track.stop());
    
    isRecording = false;
    
    // Update UI
    recordBtn.textContent = 'Start Recording';
    recordBtn.className = 'start-btn';
    statusDisplay.textContent = 'Processing audio...';
}

// Requirement 03: Transcribe & Display
async function sendAudioForTranscription() {
    const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    try {
        const res = await fetch('/api/transcribe', {
            method: 'POST',
            body: formData
        });
        
        const data = await res.json();
        
        if (data.transcript) {
            transcriptDisplay.textContent = data.transcript;
            statusDisplay.textContent = 'Transcription complete.';
        } else {
            transcriptDisplay.textContent = `Could not transcribe audio. ${data.error || ''}`;
            statusDisplay.textContent = 'Error';
        }
    } catch (err) {
        transcriptDisplay.textContent = 'Network error occurred during upload.';
        statusDisplay.textContent = 'Error';
        console.error('Transcription Request Error:', err);
    }
}