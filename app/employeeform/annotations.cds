using EmployeeService as service from '../../srv/service';


annotate EmployeeService.EmployeeDetails with @UI.LineItem: [

    { Value: employeeId,  Label: 'Employee ID' },
    { Value: firstName,   Label: 'First Name' },
    { Value: lastName,    Label: 'Last Name' },
    { Value: email,       Label: 'Email' },
    { Value: mobile,      Label: 'Mobile' },

    { Value: address,     Label: 'Address' },
    { Value: city,        Label: 'City' },
    { Value: state,       Label: 'State' },
    { Value: country,     Label: 'Country' },
    
{ Value: pincode,     Label: 'Pincode' },

    { Value: department,  Label: 'Department' },
    { Value: designation, Label: 'Designation' },
    { Value: joiningDate, Label: 'Joining Date' },
    { Value: experience,  Label: 'Experience' },
    { Value: managerName, Label: 'Manager Name' },

    { Value: isDraft,     Label: 'Draft Status' }
];
