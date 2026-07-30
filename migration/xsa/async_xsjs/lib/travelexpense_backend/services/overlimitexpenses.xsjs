// Table-output procedure delegation: returns policy-exception rows for the
// Finance Expense Approval App's "Over Limit" panel.
async function handleGet() {
    var conn = await $.db.getConnection();
    try {
        var pStmt = conn.prepareCall("CALL \"travelexpense.db.procedures::GetOverLimitExpenses\"(?)");
        var rs = await pStmt.execute();
        var rows = [];
        while (await rs[0].next()) {
            rows.push({
                EXPENSE_ID: rs[0].getInteger(1),
                TRAVEL_REQUEST_ID: rs[0].getInteger(2),
                EMPLOYEE_NAME: rs[0].getNString(3),
                EXPENSE_TYPE: rs[0].getNString(4),
                EXPENSE_DATE: rs[0].getDate(5),
                REQUESTED_AMOUNT: rs[0].getDouble(6),
                APPROVED_AMOUNT: rs[0].getDouble(7),
                POLICY_CAP: rs[0].getDouble(8)
            });
        }
        await conn.commit();
        $.response.status = $.net.http.OK;
        $.response.contentType = "application/json";
        await $.response.setBody(JSON.stringify({ d: { results: rows } }));
    } catch (e) {
        await conn.rollback();
        $.response.status = $.net.http.INTERNAL_SERVER_ERROR;
        await $.response.setBody(JSON.stringify({ error: e.message }));
    } finally {
        await conn.close();
    }
}

switch ($.request.method) {
    case $.net.http.GET:
        await handleGet();
        break;
    default:
        $.response.status = $.net.http.METHOD_NOT_ALLOWED;
}

export default {handleGet};
