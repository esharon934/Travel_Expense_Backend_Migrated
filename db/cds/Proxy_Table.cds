entity TRAVELEXPENSE_BACKEND_DB_TABLES_APPROVALLOG {
  key APPROVAL_ID       : Integer;
      TRAVEL_REQUEST_ID : Integer;
      APPROVER_ROLE     : String(20);
      ACTION            : String(20);
      COMMENTS          : String(500);
      ACTION_DATE       : Timestamp;
}

entity TRAVELEXPENSE_BACKEND_DB_TABLES_EMPLOYEE {
  key EMPLOYEE_ID : Integer;
      NAME        : String(100);
      EMAIL       : String(150);
      DEPARTMENT  : String(80);
      ROLE        : String(40);
      LOCATION    : String(80);
}

entity TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSECLAIM {
  key EXPENSE_ID        : Integer;
      TRAVEL_REQUEST_ID : Integer;
      EXPENSE_DATE      : Date;
      EXPENSE_TYPE      : String(20);
      REQUESTED_AMOUNT  : Decimal(15, 2);
      APPROVED_AMOUNT   : Decimal(15, 2);
      STATUS            : String(20);
      POLICY_FLAG       : String(20);
}

entity TRAVELEXPENSE_BACKEND_DB_TABLES_EXPENSEPOLICY {
  key POLICY_ID          : Integer;
      POLICY_NAME        : String(100);
      TRAVEL_TYPE        : String(20);
      EXPENSE_TYPE       : String(20);
      RECEIPT_REQUIRED   : String(1);
      MAX_AMOUNT_ALLOWED : Decimal(15, 2);
}

entity TRAVELEXPENSE_BACKEND_DB_TABLES_TRAVELREQUEST {
  key TRAVEL_REQUEST_ID        : Integer;
      EMPLOYEE_ID              : Integer;
      PURPOSE                  : String(200);
      TRAVEL_TYPE              : String(20);
      SOURCE                   : String(80);
      DESTINATION              : String(80);
      START_DATE               : Date;
      END_DATE                 : Date;
      ESTIMATED_COST           : Decimal(15, 2);
      ADVANCE_REQUIRED         : String(1);
      ADVANCE_AMOUNT_REQUESTED : Decimal(15, 2);
      ADVANCE_AMOUNT_APPROVED  : Decimal(15, 2);
      REQUESTED_ON             : Date;
      STATUS                   : String(40);
      REIMBURSED_AMOUNT        : Decimal(15, 2);
}
