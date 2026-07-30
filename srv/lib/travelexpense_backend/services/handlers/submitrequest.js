
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs

import cds from '@sap/cds';

async function handleSubmit(req) {
    const { travelRequestId } = req.data;

    if (!travelRequestId) {
        return req.error(400, "travelRequestId is required");
    }

    try {
        // Check whether the travel request exists
        const travelRequest = await cds.run(`
            SELECT TRAVEL_REQUEST_ID, STATUS
            FROM TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST
            WHERE TRAVEL_REQUEST_ID = ${travelRequestId}
        `);

        if (!travelRequest.length) {
            return req.error(404, "Travel request not found");
        }

        // Update the status (replacement for the HANA stored procedure)
        await cds.run(`
            UPDATE TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST
            SET STATUS = 'Waiting for Manager Approval'
            WHERE TRAVEL_REQUEST_ID = ${travelRequestId}
        `);

        // Read the updated record
        const updated = await cds.run(`
            SELECT STATUS
            FROM TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST
            WHERE TRAVEL_REQUEST_ID = ${travelRequestId}
        `);

        return {
            travelRequestId,
            status: updated[0].STATUS
        };

    } catch (e) {
        return req.error(500, e.message);
    }
}

export default handleSubmit;



// import cds from '@sap/cds';

// async function handleSubmit(req) {
//     const { travelRequestId } = req.data;

//     if (!travelRequestId) {
//         req.error(400, "travelRequestId is required");
//         return;
//     }

//     try {
//         const result = await cds.run(`CALL TRAVELEXPENSE_DB_PROCEDURES_SUBMITTRAVELREQUEST(${travelRequestId})`);
//         req.reply({ travelRequestId, status: result });
//     } catch (e) {
//         req.error(500, e.message);
//     }
// }

// export default handleSubmit;
