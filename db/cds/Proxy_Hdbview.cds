entity TRAVELEXPENSE_BACKEND_DB_VIEWS_VEXPENSECLAIMDETAIL {
      EXPENSE_TYPE      : String(20);
      EXPENSE_DATE      : Date;
      REQUESTED_AMOUNT  : Decimal(15);
      APPROVED_AMOUNT   : Decimal(15);
  key EXPENSE_ID        : Integer;
      CLAIM_STATUS      : String(20);
  key TRAVEL_REQUEST_ID : Integer;
      POLICY_FLAG       : String(20);
  key EMPLOYEE_ID       : Integer;
  key EMPLOYEE_NAME     : String(100);
      DEPARTMENT        : String(80);
      TRAVEL_TYPE       : String(20);
      PURPOSE           : String(200);
};
