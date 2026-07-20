sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/employee/form/employeeform/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend(
        "com.employee.form.employeeform.Component",
        {

            metadata: {
                manifest: "json",
                interfaces: [
                    "sap.ui.core.IAsyncContentCreation"
                ]
            },

            init() {

                UIComponent.prototype.init.apply(
                    this,
                    arguments
                );

                // Device Model
                this.setModel(
                    models.createDeviceModel(),
                    "device"
                );

                // Form Model
                this.setModel(
                    models.createFormModel(),
                    "form"
                );

                // Restore Draft
                this._loadDraft();

                this.getRouter().initialize();

            },

            _loadDraft: async function () {

                var sDraftId =
                    localStorage.getItem(
                        "draftId"
                    );

                if (!sDraftId) {
                    return;
                }

                var oFormModel =
                    this.getModel("form");

                oFormModel.setProperty(
                    "/recordId",
                    sDraftId
                );

                try {

                    var oODataModel =
                        this.getModel();

                    var oContextBinding =
                        oODataModel.bindContext(
                            "/EmployeeDetails(" +
                            sDraftId +
                            ")"
                        );

                    const oDraft =
                        await oContextBinding
                            .requestObject();

                    if (!oDraft) {
                        return;
                    }

                    // Draft Info
                    oFormModel.setProperty(
                        "/recordId",
                        oDraft.ID
                    );

                    oFormModel.setProperty(
                        "/isDraft",
                        oDraft.isDraft
                    );

                    // Form 1
                    oFormModel.setProperty(
                        "/employeeId",
                        oDraft.employeeId
                    );

                    oFormModel.setProperty(
                        "/firstName",
                        oDraft.firstName
                    );

                    oFormModel.setProperty(
                        "/lastName",
                        oDraft.lastName
                    );

                    oFormModel.setProperty(
                        "/email",
                        oDraft.email
                    );

                    oFormModel.setProperty(
                        "/mobile",
                        oDraft.mobile
                    );

                    // Form 2
                    oFormModel.setProperty(
                        "/address",
                        oDraft.address
                    );

                    oFormModel.setProperty(
                        "/city",
                        oDraft.city
                    );

                    oFormModel.setProperty(
                        "/state",
                        oDraft.state
                    );

                    oFormModel.setProperty(
                        "/country",
                        oDraft.country
                    );

                    oFormModel.setProperty(
                        "/pincode",
                        oDraft.pincode
                    );

                    // Form 3
                    oFormModel.setProperty(
                        "/department",
                        oDraft.department
                    );

                    oFormModel.setProperty(
                        "/designation",
                        oDraft.designation
                    );

                    oFormModel.setProperty(
                        "/joiningDate",
                        oDraft.joiningDate
                    );

                    oFormModel.setProperty(
                        "/experience",
                        oDraft.experience
                    );

                    oFormModel.setProperty(
                        "/managerName",
                        oDraft.managerName
                    );

                    console.log(
                        "Draft Restored Successfully",
                        oDraft
                    );

                } catch (oError) {

                    console.error(
                        "Draft Load Failed",
                        oError
                    );

                }

            }

        }
    );

});