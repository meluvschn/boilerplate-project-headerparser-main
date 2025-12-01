// index.js
require('dotenv').config();
var express = require('express');
var app = express();

// Habilitar CORS
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));

// Archivos estáticos
app.use(express.static('public'));

// Ruta principal (Portada)
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// --- SOLUCIÓN DEL PROYECTO ---

app.get("/api/whoami", function (req, res) {
  // 1. Obtener la IP.
  // En Render/Heroku, la IP real viene en 'x-forwarded-for'.
  // Si no, usamos req.socket.remoteAddress
  let ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  // 2. Obtener el idioma
  let language = req.headers['accept-language'];

  // 3. Obtener el software (User-Agent)
  let software = req.headers['user-agent'];

  // 4. Devolver el JSON
  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software
  });
});

// --- FIN ---

var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});