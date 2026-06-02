const express = require('express');
const bodyParser = require('body-parser');

const { PORT, DB_SYNC } = require('./config/serverConfig');

const apiRoutes = require('./routes/index');
const db = require('./models/index');

const app = express();

const prepareAndStartServer = async () => {

    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    app.use('/api', apiRoutes);

    if (DB_SYNC === 'true') {
        await db.sequelize.sync({ alter: true });
    }

    app.listen(PORT || 3001, async () => {
        console.log(`Server Started on Port: ${PORT}`);
    });
}

prepareAndStartServer();