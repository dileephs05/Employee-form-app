sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "com/employee/form/employeeform/util/DraftHelper",
    "com/employee/form/employeeform/model/models"
],

 function (Controller, MessageBox, MessageToast, DraftHelper, models) {
    "use strict";

    return Controller.extend(
        "com.employee.form.employeeform.controller.Form1",
        {
            onInit: function () {

            },

            onSave: async function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");

                var oODataModel =
                    this.getOwnerComponent()
                        .getModel();

                var sEmployeeId =
                    oModel.getProperty("/employeeId");

                var sFirstName =
                    oModel.getProperty("/firstName");

                var sLastName =
                    oModel.getProperty("/lastName");

                var sEmail =
                    oModel.getProperty("/email");

                var sMobile =
                    oModel.getProperty("/mobile");

                if (
                    !sEmployeeId ||
                    !sFirstName ||
                    !sLastName ||
                    !sEmail ||
                    !sMobile
                ) {

                    MessageBox.error(
                        "Please fill all mandatory fields."
                    );

                    return;
                }

                var sRecordId =
                    oModel.getProperty("/recordId");

                try {

                    // CREATE DRAFT
                    if (!sRecordId) {

                        const oContext =
                            oODataModel
                                .bindList("/EmployeeDetails")
                                .create({

                                    isDraft: true,

                                    employeeId: sEmployeeId,
                                    firstName: sFirstName,
                                    lastName: sLastName,
                                    email: sEmail,
                                    mobile: sMobile

                                });

                        await oContext.created();

                        const oCreatedData =
                            oContext.getObject();

                        sRecordId = oCreatedData.ID;

                        oModel.setProperty(
                            "/recordId",
                            sRecordId
                        );

                        localStorage.setItem(
                            "draftId",
                            sRecordId
                        );

                        MessageToast.show(
                            "Draft Created Successfully"
                        );

                    }

                    // UPDATE DRAFT
                    else {

                        const oExistingContext = await DraftHelper.getDraftContext(
                            oODataModel,
                            sRecordId
                        );

                        if (!oExistingContext) {

                            MessageBox.error(
                                "Draft record not found"
                            );

                            return;
                        }

                        oExistingContext.setProperty(
                            "employeeId",
                            sEmployeeId
                        );

                        oExistingContext.setProperty(
                            "firstName",
                            sFirstName
                        );

                        oExistingContext.setProperty(
                            "lastName",
                            sLastName
                        );

                        oExistingContext.setProperty(
                            "email",
                            sEmail
                        );

                        oExistingContext.setProperty(
                            "mobile",
                            sMobile
                        );

                        MessageToast.show(
                            "Draft Updated Successfully"
                        );

                    }

                    oModel.setProperty(
                        "/form1Editable",
                        false
                    );

                } catch (oError) {

                    console.error(oError);

                    MessageBox.error(   
                        "Error while saving draft"
                    );
                }
            },

            onEdit: function () {

                this.getOwnerComponent()
                    .getModel("form")
                    .setProperty(
                        "/form1Editable",
                        true
                    );
            },

    onNewForm: function () {

    var oModel =
        this.getOwnerComponent()
            .getModel("form");

    MessageBox.confirm(
        "Are you sure you want to start a new form? Current draft data will be cleared.",
        {
            title: "Start New Form",

            onClose: function (sAction) {

                if (
                    sAction ===
                    MessageBox.Action.OK
                ) {

                    localStorage.removeItem(
                        "draftId"
                    );
                     oModel.setData(
                        models.getInitialFormData()
                    );
                }
            }
        }
    );
},

        onNext: function () {

                var oModel =
                    this.getOwnerComponent()
                        .getModel("form");
                        

                if (
                    oModel.getProperty(
                        "/form1Editable"
                    )
                ) {

                    MessageBox.error(
                        "Please save Form 1 before proceeding."
                    );

                    return;
                }

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteForm2");
            }

        }
    );
});