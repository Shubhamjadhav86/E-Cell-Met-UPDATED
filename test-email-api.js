
const fs = require('fs');
const path = require('path');

// Native fetch is available in Node 18+

async function testEmailDelivery() {
    const baseUrl = 'http://localhost:3000/api/tec-community';
    const logFile = path.join(__dirname, 'email-test.log');

    fs.writeFileSync(logFile, 'Starting Test...\n');

    const appendLog = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    appendLog('1. Submitting test TEC Application...');

    const testEmail = 'shubhamja9863@gmail.com';

    const payload = {
        name: "Test User (Email Verification)",
        email: testEmail,
        whatsappNumber: "1234567890",
        startupName: "Test Startup",
        domain: "Technology",
        stage: "Ideation",
        message: "This is a test submission to verify email delivery."
    };

    try {
        const res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            appendLog(`Submission failed: ${res.status} ${res.statusText}`);
            const text = await res.text();
            appendLog(`Response: ${text}`);
            return;
        }

        const data = await res.json();
        appendLog('Submission successful!');
        appendLog(`Response: ${JSON.stringify(data)}`);
        appendLog('---------------------------------------------------');
        appendLog(`Please check the inbox of ${testEmail} for the confirmation email.`);

    } catch (err) {
        appendLog(`Test failed: ${err.message}`);
    }
}

// Wait a bit for server to restart before running
setTimeout(testEmailDelivery, 2000);
