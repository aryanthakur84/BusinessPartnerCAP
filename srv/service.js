const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const external = await cds.connect.to('OP_API_BUSINESS_PARTNER_SRV');

    this.on('READ', 'BusinessPartners', req => external.run(req.query));

});