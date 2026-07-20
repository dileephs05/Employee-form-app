sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "com/employee/form/employeeform/util/DraftHelper"
],

 function (Controller, MessageBox, MessageToast, DraftHelper
 ) {

    "use strict";

    return Controller.extend(
        "com.employee.form.employeeform.controller.Form2",
        {

            onPrevious: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteForm1");

            },

            onSave: async function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");

                var oODataModel =
                    this.getOwnerComponent()
                        .getModel();

                var sAddress =
                    oModel.getProperty("/address");

                var sCity =
                    oModel.getProperty("/city");

                var sState =
                    oModel.getProperty("/state");

                var sCountry =
                    oModel.getProperty("/country");

                var sPincode =
                    oModel.getProperty("/pincode");

                if (
                    !sAddress ||
                    !sCity ||
                    !sState ||
                    !sCountry ||
                    !sPincode
                ) {

                    MessageBox.error(
                        "Please fill all mandatory fields."
                    );

                    return;
                }

                var sRecordId =
                    oModel.getProperty("/recordId");

                if (!sRecordId) {

                    MessageBox.error(
                        "Draft record not found. Please save Form 1 first."
                    );

                    return;
                }

                try {

                    const oExistingContext =
    await DraftHelper
        .getDraftContext(
            oODataModel,
            sRecordId
        );


                    if (!oExistingContext) {

                        MessageBox.error(
                            "Draft record not found."
                        );

                        return;
                    }

                    oExistingContext.setProperty(
                        "address",
                        sAddress
                    );

                    oExistingContext.setProperty(
                        "city",
                        sCity
                    );

                    oExistingContext.setProperty(
                        "state",
                        sState
                    );

                    oExistingContext.setProperty(
                        "country",
                        sCountry
                    );

                    oExistingContext.setProperty(
                        "pincode",
                        sPincode
                    );

                    oModel.setProperty(
                        "/form2Editable",
                        false
                    );

                    MessageToast.show(
                        "Form 2 Draft Updated Successfully"
                    );

                } catch (oError) {

                    console.error(oError);

                    MessageBox.error(
                        "Error while updating Form 2 draft."
                    );

                }

            },

            onEdit: function () {

                this.getOwnerComponent()
                    .getModel("form")
                    .setProperty(
                        "/form2Editable",
                        true
                    );

            },

            onNext: function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");

                if (
                    oModel.getProperty(
                        "/form2Editable"
                    )
                ) {

                    MessageBox.error(
                        "Please save Form 2 before proceeding."
                    );

                    return;
                }

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteForm3");

            }

        }

    );

});