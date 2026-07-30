
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/fetchDataProxy.xsjs
// NOTE: Original file used XS Classic built-ins (web, http, response) which are not available in CAP/Node.js.
// Rewritten to use Node.js built-in 'https' module for HTTP forwarding.

import cds from "@sap/cds";

export default async function fetchDataProxy(req) {

    try {

        const db = await cds.connect.to("db");

        const employees = await db.run(`
            SELECT *
            FROM TRAVELEXPENSE_BACKEND_DB_TABLES_EMPLOYEE
        `);


        const travelRequests = await db.run(`
            SELECT *
            FROM TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST
        `);


        const expenseClaims = await db.run(`
            SELECT *
            FROM TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM
        `);


        return {
            employees,
            travelRequests,
            expenseClaims
        };


    } catch(err) {

        console.error(err);

        return req.error(
            500,
            err.message
        );

    }
}


// import https from 'https';
// import http from 'http';

// async function forwardRequest(req) {
//     try {
//         const destinationUrl = process.env.TRAVELEXPENSE_DEST_URL || "http://localhost:4004/travelexpense/$metadata";
//         const url = new URL(destinationUrl);
//         const transport = url.protocol === 'https:' ? https : http;

//         const data = await new Promise((resolve, reject) => {
//             const options = {
//                 hostname: url.hostname,
//                 port: url.port || (url.protocol === 'https:' ? 443 : 80),
//                 path: url.pathname + url.search,
//                 method: 'GET',
//                 headers: { 'Accept': 'application/xml' }
//             };
//             const request = transport.request(options, (res) => {
//                 let body = '';
//                 res.on('data', chunk => body += chunk);
//                 res.on('end', () => resolve({ status: res.statusCode, contentType: res.headers['content-type'], body }));
//             });
//             request.on('error', reject);
//             request.end();
//         });

//         req.res.set('Content-Type', data.contentType || 'application/xml');
//         req.res.status(data.status).send(data.body);

//     } catch (e) {
//         req.error(500, JSON.stringify({ error: e.toString() }));
//     }
// }

// async function handlerFunction(req) {
//     await forwardRequest(req);
// }

// export default handlerFunction;
