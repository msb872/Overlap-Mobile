import { Share } from '@capacitor/share';
import { Printer } from '@capgo/capacitor-printer';

window.OverlapNativeShare = options => Share.share(options);
window.OverlapNativePrint = options => Printer.printHtml(options);
