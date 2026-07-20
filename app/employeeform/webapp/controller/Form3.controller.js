sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "com/employee/form/employeeform/util/DraftHelper"
],function (Controller, MessageBox, MessageToast, DraftHelper) {

    "use strict";

    return Controller.extend(
        "com.employee.form.employeeform.controller.Form3",
        {

            onPrevious: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteForm2");

            },

            onSave: async function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");

                var oODataModel =
                    this.getOwnerComponent()
                        .getModel();

                var sDepartment =
                    oModel.getProperty("/department");

                var sDesignation =
                    oModel.getProperty("/designation");

                var sJoiningDate =
                    oModel.getProperty("/joiningDate");

                var sExperience =
                    oModel.getProperty("/experience");

                var sManagerName =
                    oModel.getProperty("/managerName");

                if (
                    !sDepartment ||
                    !sDesignation ||
                    !sJoiningDate ||
                    !sExperience ||
                    !sManagerName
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
                        "Draft record not found."
                    );

                    return;
                }

                try {

                    const oExistingContext = await DraftHelper.getDraftContext(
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
                        "department",
                        sDepartment
                    );

                    oExistingContext.setProperty(
                        "designation",
                        sDesignation
                    );

                    oExistingContext.setProperty(
                        "joiningDate",
                        sJoiningDate
                    );

                    oExistingContext.setProperty(
                        "experience",
                        parseInt(sExperience, 10)
                    );

                    oExistingContext.setProperty(
                        "managerName",
                        sManagerName
                    );

                    oModel.setProperty(
                        "/form3Editable",
                        false
                    );

                    MessageToast.show(
                        "Form 3 Draft Updated Successfully"
                    );

                } catch (oError) {

                    console.error(oError);

                    MessageBox.error(
                        "Error while updating Form 3 draft."
                    );

                }

            },

            onEdit: function () {

                this.getOwnerComponent()
                    .getModel("form")
                    .setProperty(
                        "/form3Editable",
                        true
                    );

            },

            onPreview: function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");

                if (
                    oModel.getProperty(
                        "/form3Editable"
                    )
                ) {

                    MessageBox.error(
                        "Please save Form 3 before proceeding."
                    );

                    return;
                }

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RoutePreview");

            }

        }

    );

});