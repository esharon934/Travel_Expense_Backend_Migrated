
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/overlimitexpenses.xsjs
import cds from '@sap/cds';

export default async function overlimitexpenses(req) {

    try {

        const db = await cds.connect.to('db');

        const result = await db.run(`
            SELECT 
                EXPENSE_ID,
                TRAVEL_REQUEST_ID,
                EXPENSE_DATE,
                EXPENSE_TYPE,
                REQUESTED_AMOUNT,
                APPROVED_AMOUNT,
                STATUS,
                POLICY_FLAG
            FROM TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM
            WHERE POLICY_FLAG = 'OVER_LIMIT'
        `);

        return result;

    } catch (e) { 
        console.error(e);
        return req.error(500, e.message);
    }
}


// import cds from '@sap/cds';

// async function handleGet(req) {
//     const tx = cds.transaction(req);
//     try {
//         const result = await tx.run(`CALL TRAVELEXPENSE_DB_PROCEDURES_GETOVERLIMITEXPENSES(?)`);
//         const rows = result.map(row => ({
//             EXPENSE_ID: row.EXPENSE_ID,
//             TRAVEL_REQUEST_ID: row.TRAVEL_REQUEST_ID,
//             EMPLOYEE_NAME: row.EMPLOYEE_NAME,
//             EXPENSE_TYPE: row.EXPENSE_TYPE,
//             EXPENSE_DATE: row.EXPENSE_DATE,
//             REQUESTED_AMOUNT: row.REQUESTED_AMOUNT,
//             APPROVED_AMOUNT: row.APPROVED_AMOUNT,
//             POLICY_CAP: row.POLICY_CAP
//         }));
//         req.reply({ d: { results: rows } });
//     } catch (e) {
//         req.error(500, e.message);
//     }
// }

// export default handleGet;
