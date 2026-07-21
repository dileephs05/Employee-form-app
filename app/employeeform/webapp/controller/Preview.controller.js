sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "com/employee/form/employeeform/model/models"
], function (Controller, MessageBox, MessageToast, models) {

    "use strict";

    return Controller.extend(
        "com.employee.form.employeeform.controller.Preview",
        {

            onPrevious: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteForm3");

            },

            onSubmit: async function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");

                var oODataModel =
                    this.getOwnerComponent()
                        .getModel();

                var sRecordId =
                    oModel.getProperty("/recordId");

                if (!sRecordId) {

                    MessageBox.error(
                        "Draft record not found."
                    );

                    return;
                }

                try {

                    const oListBinding =
                        oODataModel.bindList(
                            "/EmployeeDetails"
                        );

                    const aContexts =
                        await oListBinding.requestContexts();

                    const oExistingContext =
                        aContexts.find(
                            function (oContext) {

                                return (
                                    oContext.getObject().ID ===
                                    sRecordId
                                );

                            }
                        );

                    if (!oExistingContext) {
``
                        MessageBox.error(
                            "Draft record not found."
                        );

                        return;
                    }

                    oExistingContext.setProperty(
                        "isDraft",
                        false
                    );

                    MessageToast.show(
                        "Employee Details Submitted Successfully"
                    );

                    // Clear Draft Id
                    localStorage.removeItem(
                        "draftId"
                    );

                    // Reset Form Model
                    oModel.setData(
                        models.getInitialFormData()
                    );
                    

                    this.getOwnerComponent()
                        .getRouter()
                        .navTo("RouteDashboard");

                } catch (oError) {

                    console.error(oError);

                    MessageBox.error(
                        "Error while submitting employee details."
                    );
                }
            }
        }
    );
});