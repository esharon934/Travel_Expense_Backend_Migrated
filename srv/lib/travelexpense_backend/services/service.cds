// WARNING: This code has been generated using AI. It may contain mistakes. Please verify the code before deploying!
// #####################################################################################################################

using TRAVELEXPENSE_BACKEND_DB_TABLES_APPROVALLOG from '../../../../db/cds/Proxy_Table.cds';
using TRAVELEXPENSE_BACKEND_DB_TABLES_EMPLOYEE from '../../../../db/cds/Proxy_Table.cds';
using TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM from '../../../../db/cds/Proxy_Table.cds';
using TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSEPOLICY from '../../../../db/cds/Proxy_Table.cds';
using TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST from '../../../../db/cds/Proxy_Table.cds';
using TRAVELEXPENSE_BACKEND_DB_VIEWS_VEXPENSECLAIMDETAIL from '../../../../db/cds/Proxy_Hdbview.cds';
// using travelexpense.db.V_EXPENSECLAIMDETAIL from '../../../../db/cds/ExpenseClaimDetails.cds';

service travelexpense @(path:'/travelexpense') {

    entity Employees as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_EMPLOYEE {
        *,
        TravelRequests : association to many TravelRequests
            on TravelRequests.EMPLOYEE_ID = $self.EMPLOYEE_ID
    };

    entity TravelRequests as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST {
        *,
        Employee : association to one Employees
            on Employee.EMPLOYEE_ID = $self.EMPLOYEE_ID,
        ExpenseClaims : association to many ExpenseClaims
            on ExpenseClaims.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID,
        ApprovalLogs : association to many ApprovalLogs
            on ApprovalLogs.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID
    };

    entity ExpenseClaims as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM {
        *,
        TravelRequest : association to one TravelRequests
            on TravelRequest.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID
    };

    entity ExpensePolicies as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSEPOLICY;

    entity ApprovalLogs as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_APPROVALLOG {
        *,
        TravelRequest : association to one TravelRequests
            on TravelRequest.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID
    };

@readonly
entity ExpenseClaimDetails 
    as projection on TRAVELEXPENSE_BACKEND_DB_VIEWS_VEXPENSECLAIMDETAIL {
        key EXPENSE_ID,
        key TRAVEL_REQUEST_ID,
        key EMPLOYEE_ID,
        key EMPLOYEE_NAME,
        EXPENSE_TYPE,
        EXPENSE_DATE,
        REQUESTED_AMOUNT,
        APPROVED_AMOUNT,
        CLAIM_STATUS,
        POLICY_FLAG,
        DEPARTMENT,
        TRAVEL_TYPE,
        PURPOSE
    };

}
// using TRAVELEXPENSE_BACKEND_DB_TABLES_APPROVALLOG from '../../../../db/cds/Proxy_Table.cds';
// using TRAVELEXPENSE_BACKEND_DB_TABLES_EMPLOYEE from '../../../../db/cds/Proxy_Table.cds';
// using TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM from '../../../../db/cds/Proxy_Table.cds';
// using TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSEPOLICY from '../../../../db/cds/Proxy_Table.cds';
// using TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST from '../../../../db/cds/Proxy_Table.cds';
// using TRAVELEXPENSE_BACKEND_DB_VIEWS_VEXPENSECLAIMDETAIL from '../../../../db/cds/Proxy_Hdbview.cds';


// //converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/travelexpense.xsodata
// service travelexpense @(path:'/travelexpense') {
//     entity Employees as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_EMPLOYEE {
//         *,
//         TravelRequests: association to many TravelRequests on TravelRequests.EMPLOYEE_ID = $self.EMPLOYEE_ID
//     };

//     entity TravelRequests as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST {
//         *,
//         Employee: association to one Employees on Employee.EMPLOYEE_ID = $self.EMPLOYEE_ID,
//         ExpenseClaims: association to many ExpenseClaims on ExpenseClaims.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID,
//         ApprovalLogs: association to many ApprovalLogs on ApprovalLogs.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID
//     };

//     entity ExpenseClaims as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM {
//         *,
//         TravelRequest: association to one TravelRequests on TravelRequest.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID
//     };

//     entity ExpensePolicies as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSEPOLICY {
//         *
//     };

//     entity ApprovalLogs as projection on TRAVELEXPENSE_BACKEND_DB_TABLES_APPROVALLOG {
//         *,
//         TravelRequest: association to one TravelRequests on TravelRequest.TRAVEL_REQUEST_ID = $self.TRAVEL_REQUEST_ID
//     };

//     @readonly
//     entity ExpenseClaimDetails as projection on TRAVELEXPENSE_BACKEND_DB_VIEWS_VEXPENSECLAIMDETAIL {
//         *
//     };
// }