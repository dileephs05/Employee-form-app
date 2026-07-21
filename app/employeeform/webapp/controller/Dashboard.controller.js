sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {

    "use strict";

    return Controller.extend(
        "com.employee.form.employeeform.controller.Dashboard",
        {

            onInit: function () {

                var oDashboardModel =
                    new JSONModel({

                        totalEmployees: 0,
                        totalDrafts: 0,
                        totalSubmitted: 0,
                        employees: []

                    });

                this.getView().setModel(
                    oDashboardModel,
                    "dashboard"
                );

                this.getOwnerComponent()
                    .getRouter()
                    .getRoute("RouteDashboard")
                    .attachPatternMatched(
                        this._onRouteMatched,
                        this
                    );

            },

            _onRouteMatched:
                async function () {

                    await this._loadDashboardData();

                },

            _loadDashboardData:
                async function () {

                    var oODataModel =
                        this.getOwnerComponent()
                            .getModel();

                    const oListBinding =
                        oODataModel.bindList(
                            "/EmployeeDetails"
                        );

                    const aContexts =
                        await oListBinding.requestContexts();

                    const aEmployees =
                        aContexts.map(
                            function (oContext) {

                                return oContext.getObject();

                            }
                        );

                    const iTotalEmployees =
                        aEmployees.length;

                    const iTotalDrafts =
                        aEmployees.filter(
                            function (oEmployee) {

                                return oEmployee.isDraft;

                            }
                        ).length;

                    const iTotalSubmitted =
                        aEmployees.filter(
                            function (oEmployee) {

                                return !oEmployee.isDraft;

                            }
                        ).length;

                    this.getView()
                        .getModel("dashboard")
                        .setData({

                            totalEmployees:
                                iTotalEmployees,

                            totalDrafts:
                                iTotalDrafts,

                            totalSubmitted:
                                iTotalSubmitted,

                            employees:
                                aEmployees

                        });

                },

            onCreateEmployee:
                function () {

                    this.getOwnerComponent()
                        .getRouter()
                        .navTo(
                            "RouteForm1"
                        );

                }

        }

    );

});