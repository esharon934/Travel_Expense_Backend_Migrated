
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs
service CustomService @(path:'/custom') {

    action submitrequest(
        travelRequestId : Integer
    ) returns String;

    action travelapproval(
        travelRequestId : Integer,
        stage : String,
        action : String,
        advanceApproved : Decimal(15,2),
        comments : String
    ) returns String;

    action expenseapproval(
        expenseId : Integer,
        action : String,
        approvedAmount : Decimal(15,2)
    ) returns String;

    action overlimitexpenses() returns String;

    action fetchDataProxy() returns String;
}

// service CustomService {
//     action submitrequest() returns String;
//     action fetchDataProxy() returns String;
//     action overlimitexpenses() returns String;
//     action expenseapproval() returns String;
//     action travelapproval() returns String;
// }