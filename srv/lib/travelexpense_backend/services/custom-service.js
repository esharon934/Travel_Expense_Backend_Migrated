
//converted from: /home/user/projects/POC_Demo/Travel_Migration/async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs

import travelapproval from './handlers/travelapproval.js';
import submitrequest from './handlers/submitrequest.js';
import expenseapproval from './handlers/expenseapproval.js';
import fetchDataProxy from './handlers/fetchDataProxy.js';
import overlimitexpenses from './handlers/overlimitexpenses.js';


export default srv => {

    srv.on('submitrequest', submitrequest);

    srv.on('travelapproval', travelapproval);

    srv.on('expenseapproval', expenseapproval);

    srv.on('fetchDataProxy', fetchDataProxy);

    srv.on('overlimitexpenses', overlimitexpenses);

};


// import expenseapproval from './handlers/expenseapproval.js';
// import fetchDataProxy from './handlers/fetchDataProxy.js';
// import submitrequest from './handlers/submitrequest.js';
// import overlimitexpenses from './handlers/overlimitexpenses.js';
// import travelapproval from './handlers/travelapproval.js';


// export default (srv) => {
//     srv.on('submitrequest', submitrequest);
//     srv.on('fetchDataProxy', fetchDataProxy);
//     srv.on('overlimitexpenses', overlimitexpenses);
//     srv.on('expenseapproval', expenseapproval);
//     srv.on('travelapproval', travelapproval);
// }