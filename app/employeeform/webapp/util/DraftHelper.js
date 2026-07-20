sap.ui.define([], function () {

    "use strict";

    return {

        getDraftContext:
            async function (
                oODataModel,
                sRecordId
            ) {

                const oListBinding =
                    oODataModel.bindList(
                        "/EmployeeDetails"
                    );

                const aContexts =
                    await oListBinding
                        .requestContexts();

                return aContexts.find(
                    function (oContext) {

                        return (
                            oContext.getObject().ID ===
                            sRecordId
                        );

                    }
                );

            }

    };

});