const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { createClient } = require('@deepgram/sdk');
require('dotenv').config();

const app = express();
app.use(cors());


app.use(express.static('public'));


const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

const upload = multer({ storage: multer.memoryStorage() });

app.get('/api/balance', async (req, res) => {
    try {
        const apiKey = process.env.DEEPGRAM_API_KEY;

        const projectRes = await fetch('https://api.deepgram.com/v1/projects', {
            headers: { 'Authorization': `Token ${apiKey}` }
        });
        const projectData = await projectRes.json();
        
        if (!projectData.projects || projectData.projects.length === 0) {
            return res.status(404).json({ error: 'No projects found' });
        }
        const projectId = projectData.projects[0].project_id;


        const balanceRes = await fetch(`https://api.deepgram.com/v1/projects/${projectId}/balances`, {
            headers: { 'Authorization': `Token ${apiKey}` }
        });
        const balanceData = await balanceRes.json();

      
        console.log("Raw Deepgram Balance Data:", balanceData);

        if (!balanceRes.ok) {
            return res.status(400).json({ error: 'API Key lacks billing permissions' });
        }

        if (balanceData.balances && balanceData.balances.length > 0) {
            const totalAmount = balanceData.balances.reduce((acc, curr) => acc + curr.amount, 0);
            res.json({ balance: totalAmount });
        } else {
            res.json({ balance: 0 }); 
        }

    } catch (error) {
        console.error('Balance Route Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
app.post('/api/transcribe', upload.single('audio'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }

       
        const { result, error } = await deepgram.listen.prerecorded.transcribeFile(
            req.file.buffer,
            {
                model: 'nova-2',
                smart_format: true,
                mimetype: req.file.mimetype,
            }
        );

        if (error) return res.status(400).json({ error: 'Transcription failed via API' });

       
        const transcript = result.results?.channels[0]?.alternatives[0]?.transcript || 'No speech detected.';
        
        res.json({ transcript });
    } catch (error) {
        console.error('Transcription error:', error);
        res.status(500).json({ error: 'Internal server error during transcription' });
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));