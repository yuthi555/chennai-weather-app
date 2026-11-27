const express = require('express');
const app = express();

app.get('/', (req, res) => {

    const options = {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const date = new Date().toLocaleDateString('en-IN', options);

    const time = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata'
    });

    const weather = {
        city: 'Chennai',
        temperature: '32°C',
        condition: 'Sunny'
    };

    res.send(`
    <html>
    <head>
        <title>Chennai Dashboard</title>
        <style>
            body {
                font-family: Arial;
                text-align:center;
                background:#f0f8ff;
                margin-top:80px;
            }
            .card {
                width:400px;
                margin:auto;
                padding:20px;
                box-shadow:0 0 10px #ccc;
                border-radius:10px;
                background:white;
            }
            h1{
                color:#0078d7;
            }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>Chennai Dashboard</h1>

            <h2>Date</h2>
            <p>${date}</p>

            <h2>Time</h2>
            <p>${time}</p>

            <h2>Weather</h2>
            <p>${weather.temperature}</p>
            <p>${weather.condition}</p>
        </div>
    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log('Server started on port 3000');
});

module.exports = app;