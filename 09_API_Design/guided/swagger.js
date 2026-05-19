
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Film",
            version: "1.0.0",
            description: "Dokumentasi interaktif untuk layanan film sederhana"
        },
        servers: [
            {
                url: "http://localhost:8000",
                description: "Server pengembangan"
            }
        ]
    },
    apis: ["./app.js"]
};

const specs = swaggerJSDoc(options);
module.exports = { swaggerUi, specs };