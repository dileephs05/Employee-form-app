namespace employee.forms;

entity EmployeeDetails {

    key ID : UUID;

    isDraft : Boolean default true;

    // Form 1
    employeeId  : String(20);
    firstName   : String(50);
    lastName    : String(50);
    email       : String(100);
    mobile      : String(20);

    // Form 2
    address     : String(200);
    city        : String(50);
    state       : String(50);
    country     : String(50);
    pincode     : String(10);

    // Form 3
    department  : String(50);
    designation : String(50);
    joiningDate : Date;
    experience  : Integer;
    managerName : String(50);

}
