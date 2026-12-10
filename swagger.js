import swaggerAutogen from 'swagger-autogen'

const doc = {
    info:{
        title : 'API pruebas de documentación',
        description: 'API REST para gestionar clientes',
        version: '1.0.0'
    },
    host: 'localhost:3000',
    schemes: ['http']
};

const outputFile = './swagger-output.json';
const endpointsFiles =['./routes/routesclientes.js'];

swaggerAutogen()(outputFile,endpointsFiles,doc);