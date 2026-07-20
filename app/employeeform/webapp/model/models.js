sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function (JSONModel, Device) {
    "use strict";
    return {

        getInitialFormData: function () {
            return {
                
                // Draft Record ID
                recordId: "",

                // Draft Status
                isDraft: true,

                // Editable Flags
                form1Editable: true,
                form2Editable: true,
                form3Editable: true,

                // Form 1
                employeeId: "",
                firstName: "",
                lastName: "",
                email: "",
                mobile: "",

                // Form 2
                address: "",
                city: "",
                state: "",
                country: "",
                pincode: "",

                // Form 3
                department: "",
                designation: "",
                joiningDate: "",
                experience: "",
                managerName: ""

            };

        },

        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        createFormModel: function () {
            var oModel = new JSONModel(
                this.getInitialFormData()
            );
            oModel.setDefaultBindingMode("TwoWay");
            return oModel;
        }
    };
});