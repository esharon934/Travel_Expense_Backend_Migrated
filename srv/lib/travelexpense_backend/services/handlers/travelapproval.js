
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs
import cds from '@sap/cds';

export default async function handleApproval(req) {

    const {
        travelRequestId,
        stage,
        action,
        advanceApproved = 0.00,
        comments = ""
    } = req.data;


    if (!travelRequestId || !stage || !action) {
        return req.error(
            400,
            "travelRequestId, stage and action are required"
        );
    }


    const {
        TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST: TravelRequests,
        TRAVELEXPENSE_BACKEND_DB_TABLES_APPROVALLOG: ApprovalLogs
    } = cds.entities;


    if (!TravelRequests || !ApprovalLogs) {
        return req.error(
            500,
            "Database entities not found"
        );
    }


    try {

        // Get Travel Request
        const travelRequest = await SELECT.one
            .from(TravelRequests)
            .where({
                TRAVEL_REQUEST_ID: travelRequestId
            });


        if (!travelRequest) {
            return req.error(
                404,
                "Travel request not found"
            );
        }


        let newStatus;


        if (action.toLowerCase() === "reject") {

            newStatus = "Rejected";

        } else {

            if (stage.toLowerCase() === "manager") {

                if (travelRequest.ADVANCE_REQUIRED === "Y") {
                    newStatus = "Waiting for Finance Approval";
                } else {
                    newStatus = "Approved";
                }

            } 
            else if (stage.toLowerCase() === "finance") {

                newStatus = "Finance Approved";

            }
            else {

                return req.error(
                    400,
                    "Invalid approval stage"
                );

            }

        }



        // Update Travel Request
        await UPDATE(TravelRequests)
            .set({
                STATUS: newStatus,
                ADVANCE_AMOUNT_APPROVED: advanceApproved
            })
            .where({
                TRAVEL_REQUEST_ID: travelRequestId
            });



        // Generate Approval ID
        const logs = await SELECT.from(ApprovalLogs);

        const nextApprovalId =
            logs.length > 0
                ? Math.max(...logs.map(x => x.APPROVAL_ID)) + 1
                : 1;



        // Insert Approval Log
        await INSERT.into(ApprovalLogs).entries({

            APPROVAL_ID: nextApprovalId,
            TRAVEL_REQUEST_ID: travelRequestId,
            APPROVER_ROLE: stage,
            ACTION: action,
            COMMENTS: comments,
            ACTION_DATE: new Date()

        });



        return {

            travelRequestId,
            status: newStatus,
            advanceApproved,
            comments

        };


    } catch(error) {

        console.error(
            "Travel approval failed:",
            error
        );

        return req.error(
            500,
            error.message
        );

    }
}



// import cds from '@sap/cds';

// async function handleApproval(req) {
//     const { travelRequestId, stage, action, advanceApproved = 0.00, comments = "" } = req.data;

//     if (!travelRequestId || !stage || !action) {
//         req.error(400, "travelRequestId, stage and action are required");
//         return;
//     }

//     try {
//         await cds.run(`CALL TRAVELEXPENSE_BACKEND_DB_PROCEDURES_PROCESS_TRAVEL_APPROVAL(?, ?, ?, ?, ?)`, [
//             travelRequestId, stage, action, advanceApproved, comments
//         ]);

//         const result = await cds.run(`SELECT STATUS FROM TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST WHERE TRAVEL_REQUEST_ID = ?`, [travelRequestId]);

//         const newStatus = result.length ? result[0].STATUS : "";

//         req.reply({ travelRequestId, status: newStatus });

//     } catch (e) {
//         req.error(500, e.message);
//     }
// }

// export default handleApproval;
