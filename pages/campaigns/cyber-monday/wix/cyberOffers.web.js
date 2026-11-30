import { Permissions, webMethod } from 'wix-web-module';
import { readActive, readContent } from 'backend/cyberOffers';
export const activeCyberOffers=webMethod(Permissions.Anyone,()=>readActive('live'));
export const testCyberOffers=webMethod(Permissions.Admin,()=>readActive('test'));
export const previewCyberOffers=webMethod(Permissions.Admin,()=>readActive('preview'));

// Content methods are additive: existing array methods remain available to cached pages.
export const activeCyberContent=webMethod(Permissions.Anyone,()=>readContent('live'));
export const testCyberContent=webMethod(Permissions.Admin,()=>readContent('test'));
export const previewCyberContent=webMethod(Permissions.Admin,()=>readContent('preview'));
