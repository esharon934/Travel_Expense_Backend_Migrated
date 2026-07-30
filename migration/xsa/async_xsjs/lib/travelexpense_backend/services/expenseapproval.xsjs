async function handleExpenseApproval() {

    var body = $.request.body ? JSON.parse($.request.body.asString()) : {};

    var expenseId = body.expenseId;
    var action = body.action;
    var approvedAmount = body.approvedAmount || 0.00;


    if (!expenseId || !action) {

        $.response.status = $.net.http.BAD_REQUEST;
        $.response.contentType = "application/json";

        await $.response.setBody(JSON.stringify({
            error: "expenseId and action are required"
        }));

        return;
    }


    var conn = await $.db.getConnection();


    try {


        // Call SQLScript Procedure
        var pStmt = conn.prepareCall(
            'CALL"travelexpense_backend.db.procedures::ProcessExpenseApproval"(?, ?, ?, ?, ?)'
        );


        pStmt.setInteger(1, parseInt(expenseId,10));
        pStmt.setString(2, action);
        pStmt.setDouble(3, approvedAmount);


        await pStmt.execute();


        await conn.commit();



        /*
         * Fetch updated ExpenseClaim details
         */

        var stmt = conn.prepareStatement(
            'SELECT "POLICY_FLAG", ' +
            '"APPROVED_AMOUNT", ' +
            '"STATUS", ' +
            '"TRAVEL_REQUEST_ID" ' +
            'FROM "travelexpense_backend.db.tables::ExpenseClaim" ' +
            'WHERE "EXPENSE_ID" = ?'
        );


        stmt.setInteger(1, parseInt(expenseId,10));


        var rs = await stmt.executeQuery();


        var policyFlag = "";
        var finalApprovedAmount = 0;
        var status = "";
        var travelRequestId = 0;


        if (await rs.next()) {

            policyFlag = rs.getString(1);
            finalApprovedAmount = rs.getDouble(2);
            status = rs.getString(3);
            travelRequestId = rs.getInteger(4);

        }


        await rs.close();
        await stmt.close();



        /*
         * Fetch updated reimbursement total
         */


        var stmt2 = conn.prepareStatement(
            'SELECT "REIMBURSED_AMOUNT" ' +
            'FROM "travelexpense_backend.db.tables::TravelRequest" ' +
            'WHERE "TRAVEL_REQUEST_ID" = ?'
        );


        stmt2.setInteger(1, travelRequestId);


        var rs2 = await stmt2.executeQuery();


        var reimbursedAmount = 0;


        if (await rs2.next()) {

            reimbursedAmount = rs2.getDouble(1);

        }


        await rs2.close();
        await stmt2.close();



        $.response.status = $.net.http.OK;
        $.response.contentType = "application/json";


        await $.response.setBody(JSON.stringify({

            expenseId: expenseId,
            status: status,
            approvedAmount: finalApprovedAmount,
            reimbursedAmount: reimbursedAmount,
            policyFlag: policyFlag

        }));



    } catch(e) {


        await conn.rollback();


        $.response.status = $.net.http.INTERNAL_SERVER_ERROR;
        $.response.contentType = "application/json";


        await $.response.setBody(JSON.stringify({

            error: e.message

        }));


    } finally {


        await conn.close();

    }

}



switch ($.request.method) {


    case $.net.http.POST:

        await handleExpenseApproval();

        break;



    default:


        $.response.status = $.net.http.METHOD_NOT_ALLOWED;
        $.response.contentType = "application/json";


        await $.response.setBody(JSON.stringify({

            error: "Only POST requests are allowed"

        }));

}
export default {handleExpenseApproval};
