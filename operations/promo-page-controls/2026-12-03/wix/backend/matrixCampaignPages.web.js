import {Permissions,webMethod} from 'wix-web-module';
import {readCampaignPage} from 'backend/matrixCampaignPages';
export const activeBlackFriday=webMethod(Permissions.Anyone,()=>readCampaignPage('blackFriday','live'));
export const previewBlackFriday=webMethod(Permissions.Admin,()=>readCampaignPage('blackFriday','preview'));
export const activeCyberPage=webMethod(Permissions.Anyone,()=>readCampaignPage('cyberPage','live'));
export const previewCyberPage=webMethod(Permissions.Admin,()=>readCampaignPage('cyberPage','preview'));
