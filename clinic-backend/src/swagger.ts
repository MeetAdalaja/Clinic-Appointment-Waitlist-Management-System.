import swaggerAutogen from 'swagger-autogen';
import path from 'node:path';

const doc = {
    info: {
        title: 'Clinic Management API',
        version: '1.0.0',
        description: 'REST API for Clinic Management System'
    },
    servers: [
        {
            url: '/'
        }
    ]
};

const outputFile = path.resolve(__dirname, '../swagger.json');

const endpointsFiles = [
    path.resolve(__dirname, 'app.ts')
];

swaggerAutogen({ openapi: '3.0.0' })(
    outputFile,
    endpointsFiles,
    doc
);