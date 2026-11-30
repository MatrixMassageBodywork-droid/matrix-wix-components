import { Permissions, webMethod } from 'wix-web-module';
import { readActive } from 'backend/cyberOffers';
export const activeCyberOffers=webMethod(Permissions.Anyone,()=>readActive('live'));
export const testCyberOffers=webMethod(Permissions.Admin,()=>readActive('test'));
export const previewCyberOffers=webMethod(Permissions.Admin,()=>readActive('preview'));
