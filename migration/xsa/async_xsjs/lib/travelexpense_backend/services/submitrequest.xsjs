// // Procedure-delegation pattern: XSJS validates the request, then calls
// // into SQLScript for the actual state transition + business logic.
// function handleSubmit() {
//     var body = $.request.body ? JSON.parse($.request.body.asString()) : {};
//     var travelRequestId = body.travelRequestId;

//     if (!travelRequestId) {
//         $.response.status = $.net.http.BAD_REQUEST;
//         $.response.setBody(JSON.stringify({ error: "travelRequestId is required" }));
//         return;
//     }

//     var conn = $.db.getConnection();
//     try {
//         var pStmt = conn.prepareCall("CALL \"travelexpense.db.procedures::SubmitTravelRequest\"(?, ?)");
//         pStmt.setInteger(1, travelRequestId);
//         pStmt.execute();

//         var result = pStmt.getParameterValue(2);
//         conn.commit();

//         $.response.status = $.net.http.OK;
//         $.response.setBody(JSON.stringify({ travelRequestId: travelRequestId, status: result }));
//     } catch (e) {
//         conn.rollback();
//         $.response.status = $.net.http.INTERNAL_SERVER_ERROR;
//         $.response.setBody(JSON.stringify({ error: e.message }));
//     } finally {
//         conn.close();
//     }
// }

// switch ($.request.method) {
//     case $.net.http.POST:
//         handleSubmit();
//         break;
//     default:
//         $.response.status = $.net.http.METHOD_NOT_ALLOWED;
// }

// Procedure-delegation pattern: XSJS validates the request, then calls
// into SQLScript for the actual state transition + business logic.

async function handleSubmit() {
    var body = $.request.body ? JSON.parse($.request.body.asString()) : {};
    var travelRequestId = body.travelRequestId;

    if (!travelRequestId) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.contentType = "application/json";
        await $.response.setBody(JSON.stringify({
            error: "travelRequestId is required"
        }));
        return;
    }

    var conn = await $.db.getConnection();

    try {

        var pStmt = conn.prepareCall(
            'CALL"travelexpense_backend.db.procedures::SubmitTravelRequest"(?, ?)'
        );

        // pStmt.setInteger(1, parseInt(travelRequestId, 10));
        // pStmt.execute();

        // var result = pStmt.getParameterValue(2);

        // conn.commit();

        // $.response.status = $.net.http.OK;
        // $.response.contentType = "application/json";
        // $.response.setBody(JSON.stringify({
        //     travelRequestId: travelRequestId,
        //     status: result
        // }));
        
        
        
        pStmt.setInteger(1, parseInt(travelRequestId, 10));
        await pStmt.execute();
        
        await conn.commit();
        
        $.response.status = $.net.http.OK;
        $.response.contentType = "application/json";
        await $.response.setBody(JSON.stringify({
            travelRequestId: travelRequestId,
            status: "Waiting for Manager Approval"
        }));
        
        

    } catch (e) {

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
        await handleSubmit();
        break;

    default:
        $.response.status = $.net.http.METHOD_NOT_ALLOWED;
        $.response.contentType = "application/json";
        await $.response.setBody(JSON.stringify({
            error: "Only POST requests are allowed."
        }));
}

export default {handleSubmit};
