// Procedure-delegation pattern for Manager and Finance approvals.

function handleApproval() {

    var body = $.request.body ? JSON.parse($.request.body.asString()) : {};

    var travelRequestId = parseInt(body.travelRequestId, 10);
    var stage = body.stage;
    var action = body.action;
    var advanceApproved = body.advanceApproved || 0.00;
    var comments = body.comments || "";

    if (!travelRequestId || !stage || !action) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.contentType = "application/json";
        $.response.setBody(JSON.stringify({
            error: "travelRequestId, stage and action are required"
        }));
        return;
    }

    var conn = $.db.getConnection();

    try {

        // Call SQLScript procedure
        var pStmt = conn.prepareCall(
            'CALL "TRAVELEXPENSE"."travelexpense_backend.db.procedures::ProcessTravelApproval"(?, ?, ?, ?, ?, ?)'
        );

        pStmt.setInteger(1, travelRequestId);
        pStmt.setString(2, stage);
        pStmt.setString(3, action);
        pStmt.setDouble(4, advanceApproved);
        pStmt.setString(5, comments);

        pStmt.execute();

        // Read updated status from database
        var stmt = conn.prepareStatement(
            'SELECT "STATUS" FROM "TRAVELEXPENSE"."travelexpense_backend.db.tables::TravelRequest" WHERE "TRAVEL_REQUEST_ID" = ?'
        );

        stmt.setInteger(1, travelRequestId);

        var rs = stmt.executeQuery();

        var newStatus = "";

        if (rs.next()) {
            newStatus = rs.getString(1);
        }

        conn.commit();

        $.response.status = $.net.http.OK;
        $.response.contentType = "application/json";
        $.response.setBody(JSON.stringify({
            travelRequestId: travelRequestId,
            status: newStatus
        }));

    } catch (e) {

        conn.rollback();

        $.response.status = $.net.http.INTERNAL_SERVER_ERROR;
        $.response.contentType = "application/json";
        $.response.setBody(JSON.stringify({
            error: e.message
        }));

    } finally {

        conn.close();

    }
}

switch ($.request.method) {

    case $.net.http.POST:
        handleApproval();
        break;

    default:
        $.response.status = $.net.http.METHOD_NOT_ALLOWED;
        $.response.contentType = "application/json";
        $.response.setBody(JSON.stringify({
            error: "Only POST requests are allowed."
        }));
}