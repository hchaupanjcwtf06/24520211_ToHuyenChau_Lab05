import { createApprovalController } from './approval.js';
import { createConsentClient } from './consent.js';
import { createSupportTool } from './supportTool.js';

export function createSupportScope({api,dispatch,roomId,userId}) {
 let active=false;const controller=createApprovalController(),client=createConsentClient(controller);
 const tool=createSupportTool({client,api,dispatch,isAuthorized:()=>active&&Boolean(userId),isCurrentRoom:id=>active&&id===roomId});
 return {controller,tools:[tool],activate:()=>{active=true;controller.activate();},deactivate:()=>{active=false;controller.dispose();}};
}
