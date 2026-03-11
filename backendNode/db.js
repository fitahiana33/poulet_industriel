const sql = require('mssql');

const config = {
    user: 'sa',
    password: 'Admin123!',
    server: 'localhost',
    database: 'ElevagePoulet',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

let pool;

async function getPool() {
    if (!pool) {
        pool = await sql.connect(config);
        console.log('Connecté à SQL Server');
    }
    return pool;
}

module.exports = { getPool, sql };
