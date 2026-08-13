const express = require('express');
const sql = require('mssql');
const app = express();

const config = {
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: { encrypt: true }
};

app.get('/', async (req, res) => {
  try {
    await sql.connect(config);
    const result = await sql.query('SELECT * FROM Clients');
    let html = '<h1>Clients - MM Lab  via githube tenant A A </h1><table border="1" cellpadding="8"><tr><th>Id</th><th>Nom</th><th>Ville</th><th>Date</th></tr>';
    result.recordset.forEach(c => {
      html += `<tr><td>${c.Id}</td><td>${c.Nom}</td><td>${c.Ville}</td><td>${c.DateInscription}</td></tr>`;
    });
    html += '</table>';
    res.send(html);
  } catch (err) {
    res.status(500).send('Erreur de connexion : ' + err.message);
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log('App démarrée sur le port ' + port));