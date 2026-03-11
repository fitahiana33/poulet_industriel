const express = require('express');
const cors = require('cors');

const raceRoutes = require('./routes/race.routes');
const lotRoutes = require('./routes/lot.routes');
const mortRoutes = require('./routes/mort.routes');
const oeufRoutes = require('./routes/oeuf.routes');
const eclosionRoutes = require('./routes/eclosion.routes');
const venteRoutes = require('./routes/vente.routes');
const suiviRoutes = require('./routes/suivi.routes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/races', raceRoutes);
app.use('/api/lots', lotRoutes);
app.use('/api/morts', mortRoutes);
app.use('/api/oeufs', oeufRoutes);
app.use('/api/eclosions', eclosionRoutes);
app.use('/api/ventes', venteRoutes);
app.use('/api/suivi', suiviRoutes);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
