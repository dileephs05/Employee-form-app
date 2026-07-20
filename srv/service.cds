using { employee.forms as db } from '../db/schema';

service EmployeeService {

    entity EmployeeDetails
        as projection on db.EmployeeDetails;

}