
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs
import cds from '@sap/cds';

const { SELECT, UPDATE } = cds.ql;

async function handleExpenseApproval(req) {
    const { expenseId, action, approvedAmount = 0.00 } = req.data;

    if (!expenseId || !action) {
        return req.error(400, "expenseId and action are required");
    }

    try {

        // Fetch the expense claim
        const expenseClaim = await SELECT.one
            .from('TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM')
            .where({ EXPENSE_ID: expenseId });

        if (!expenseClaim) {
            return req.error(404, "Expense claim not found");
        }

        let status = expenseClaim.STATUS;
        let policyFlag = expenseClaim.POLICY_FLAG || "";

        // Determine new status
        if (action.toLowerCase() === "approve") {
            status = "APPROVED";
        } else if (action.toLowerCase() === "reject") {
            status = "REJECTED";
        } else {
            return req.error(400, "Action must be Approve or Reject");
        }

        // Update Expense Claim
        await UPDATE('TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM')
            .set({
                STATUS: status,
                APPROVED_AMOUNT: approvedAmount
            })
            .where({ EXPENSE_ID: expenseId });

        // Update reimbursed amount only if approved
        if (status === "APPROVED") {
            await UPDATE('TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST')
                .set({
                    REIMBURSED_AMOUNT: approvedAmount
                })
                .where({
                    TRAVEL_REQUEST_ID: expenseClaim.TRAVEL_REQUEST_ID
                });
        }

        // Read updated Expense Claim
        const updatedExpense = await SELECT.one
            .from('TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM')
            .where({ EXPENSE_ID: expenseId });

        // Read updated Travel Request
        const travelRequest = await SELECT.one
            .from('TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST')
            .where({
                TRAVEL_REQUEST_ID: expenseClaim.TRAVEL_REQUEST_ID
            });

        return {
            expenseId: updatedExpense.EXPENSE_ID,
            status: updatedExpense.STATUS,
            approvedAmount: updatedExpense.APPROVED_AMOUNT,
            reimbursedAmount: travelRequest.REIMBURSED_AMOUNT,
            policyFlag: updatedExpense.POLICY_FLAG
        };

    } catch (e) {
        req.error(500, e.message);
    }
}

export default handleExpenseApproval;



// import cds from '@sap/cds';

// async function handleExpenseApproval(req) {
//     const { expenseId, action, approvedAmount = 0.00 } = req.data;

//     if (!expenseId || !action) {
//         return req.error(400, "expenseId and action are required");
//     }

//     try {
//         await cds.run(`CALL TRAVELEXPENSE_BACKEND_DB_PROCEDURES_PROCESS_EXPENSE_APPROVAL(${expenseId}, '${action}', ${approvedAmount})`);

//         const expenseClaimResult = await cds.run(`
//             SELECT POLICY_FLAG, APPROVED_AMOUNT, STATUS, TRAVEL_REQUEST_ID
//             FROM TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM
//             WHERE EXPENSE_ID = ${expenseId}
//         `);

//         const { POLICY_FLAG, APPROVED_AMOUNT, STATUS, TRAVEL_REQUEST_ID } = expenseClaimResult[0];

//         const travelRequestResult = await cds.run(`
//             SELECT REIMBURSED_AMOUNT
//             FROM TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST
//             WHERE TRAVEL_REQUEST_ID = ${TRAVEL_REQUEST_ID}
//         `);

//         const { REIMBURSED_AMOUNT } = travelRequestResult[0];

//         return {
//             expenseId,
//             status: STATUS,
//             approvedAmount: APPROVED_AMOUNT,
//             reimbursedAmount: REIMBURSED_AMOUNT,
//             policyFlag: POLICY_FLAG
//         };

//     } catch (e) {
//         req.error(500, e.message);
//     }
// }

// export default handleExpenseApproval;
