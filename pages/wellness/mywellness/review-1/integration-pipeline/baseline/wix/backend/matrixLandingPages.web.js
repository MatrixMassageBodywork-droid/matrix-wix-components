import {Permissions,webMethod} from 'wix-web-module';
import {readLandingPage} from 'backend/matrixLandingPages';
// The caller cannot select a mode, private version, arbitrary page or future clock.
export const activeHolidayLanding=webMethod(Permissions.Anyone,()=>readLandingPage('holiday-gifts','live'));
export const previewHolidayLanding=webMethod(Permissions.Admin,()=>readLandingPage('holiday-gifts','preview'));
