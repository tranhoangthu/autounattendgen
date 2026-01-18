var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#Architecture').click(update);
  $('#Chess').click(update);
  $('#FreeCell').click(update);
  $('#InboxGames').click(update);
  $('#InternetGames').click(update);
  $('#Hearts').click(update);
  $('#Indexing-Service-Package').click(update);
  $('#InternetBackgammon').click(update);
  $('#InternetCheckers').click(update);
  $('#Internet-Explorer-Optional').click(update);
  $('#Printing-Foundation-InternetPrinting-Client').click(update);
  $('#InternetSpades').click(update);
  $('#Printing-Foundation-LPDPrintService').click(update);
  $('#Printing-Foundation-LPRPortMonitor').click(update);
  $('#Shanghai').click(update);
  $('#MediaPlayback').click(update);
  $('#NetFx3').click(update);
  $('#Minesweeper').click(update);
  $('#MoreGames').click(update);
  $('#Printing-Foundation-Features').click(update);
  $('#PurblePlace').click(update);
  $('#RasCMAK').click(update);
  $('#RasRip').click(update);
  $('#ScanManagementConsole').click(update);
  $('#SimpleTCP').click(update);
  $('#SNMP').click(update);
  $('#Solitaire').click(update);
  $('#SpiderSolitaire').click(update);
  $('#TabletPCOC').click(update);
  $('#TelnetClient').click(update);
  $('#TelnetServer').click(update);
  $('#TFTP').click(update);
  $('#OpticalMediaDisc').click(update);
  $('#FaxServicesClientPackage').click(update);
  $('#MediaCenter').click(update);
  $('#WindowsMediaPlayer').click(update);
  $('#SearchEngine-Client-Package').click(update);
  $('#TIFFIFilter').click(update);
  $('#WindowsGadgetPlatform').click(update);
  $('#WMISnmpProvider').click(update);
  $('#Printing-XPSServices-Features').click(update);
  $('#Xps-Foundation-Xps-Viewer').click(update);

  update();
});


var template = [
'@echo off',
'GOTO EndComment',
'<!--*************************************************',
'Modify & Prompt with Tr?n Hoàng Th? | Code on Antigravity',
';http://www.windowsafg.com',
'',
'Installation Notes',
'Location: <?Location?>',
'Notes: <?Comments?>',
'**************************************************-->',
':EndComment',
'@echo off',
'echo Now configuring Windows Features.',
'',
'dism /Online /<?ChessTitans?>-Feature /FeatureName:"Chess" /NoRestart',
'dism /Online /<?FreeCell?>-Feature /FeatureName:"FreeCell" /NoRestart',
'dism /Online /<?InboxGames?>-Feature /FeatureName:"InboxGames" /NoRestart',
'dism /Online /<?InternetGames?>-Feature /FeatureName:"Internet Games" /NoRestart',
'dism /Online /<?Hearts?>-Feature /FeatureName:"Hearts" /NoRestart',
'dism /Online /<?IndexingService?>-Feature /FeatureName:"Indexing-Service-Package" /NoRestart',
'dism /Online /<?InternetBackgammon?>-Feature /FeatureName:"Internet Backgammon" /NoRestart',
'dism /Online /<?InternetCheckers?>-Feature /FeatureName:"Internet Checkers" /NoRestart',
'dism /Online /<?InternetExplorer8?>-Feature /FeatureName:"Internet-Explorer-Optional-<?Architecture?>" /NoRestart',
'dism /Online /<?InternetPrintingClient?>-Feature /FeatureName:"Printing-Foundation-InternetPrinting-Client" /NoRestart',
'dism /Online /<?InternetSpades?>-Feature /FeatureName:"Internet Spades" /NoRestart',
'dism /Online /<?LPDPrintService?>-Feature /FeatureName:"Printing-Foundation-LPDPrintService" /NoRestart',
'dism /Online /<?LPRPortMonitor?>-Feature /FeatureName:"Printing-Foundation-LPRPortMonitor" /NoRestart',
'dism /Online /<?MahjongTitans?>-Feature /FeatureName:"Shanghai" /NoRestart',
'dism /Online /<?MediaFeatures?>-Feature /FeatureName:"MediaPlayback" /NoRestart',
'dism /Online /<?NetFx3?>-Feature /FeatureName:"NetFx3" /NoRestart',
'dism /Online /<?Minesweeper?>-Feature /FeatureName:"Minesweeper" /NoRestart',
'dism /Online /<?MoreGames?>-Feature /FeatureName:"More Games" /NoRestart',
'dism /Online /<?PrintServices?>-Feature /FeatureName:"Printing-Foundation-Features" /NoRestart',
'dism /Online /<?PurblePlace?>-Feature /FeatureName:"PurblePlace" /NoRestart',
'dism /Online /<?RASCMAKfeature?>-Feature /FeatureName:"RasCMAK" /NoRestart',
'dism /Online /<?RIPListener?>-Feature /FeatureName:"RasRip" /NoRestart',
'dism /Online /<?ScanManagement?>-Feature /FeatureName:"ScanManagementConsole" /NoRestart',
'dism /Online /<?SimpleTCPIPservices?>-Feature /FeatureName:"SimpleTCP" /NoRestart',
'dism /Online /<?SNMPFeature?>-Feature /FeatureName:"SNMP" /NoRestart',
'dism /Online /<?Solitaire?>-Feature /FeatureName:"Solitaire" /NoRestart',
'dism /Online /<?SpiderSolitaire?>-Feature /FeatureName:"SpiderSolitaire" /NoRestart',
'dism /Online /<?TabletPCOptionalComponents?>-Feature /FeatureName:"TabletPCOC" /NoRestart',
'dism /Online /<?TelnetClient?>-Feature /FeatureName:"TelnetClient" /NoRestart',
'dism /Online /<?TelnetServer?>-Feature /FeatureName:"TelnetServer" /NoRestart',
'dism /Online /<?TFTPClient?>-Feature /FeatureName:"TFTP" /NoRestart',
'dism /Online /<?WindowsDVDMaker?>-Feature /FeatureName:"OpticalMediaDisc" /NoRestart',
'dism /Online /<?WindowsFaxandScan?>-Feature /FeatureName:"FaxServicesClientPackage" /NoRestart',
'dism /Online /<?WindowsMediaCenter?>-Feature /FeatureName:"MediaCenter" /NoRestart',
'dism /Online /<?WindowsMediaPlayer?>-Feature /FeatureName:"WindowsMediaPlayer" /NoRestart',
'dism /Online /<?WindowsSearch?>-Feature /FeatureName:"SearchEngine-Client-Package" /NoRestart',
'dism /Online /<?WindowsTIFFIFilter?>-Feature /FeatureName:"TIFFIFilter" /NoRestart',
'dism /Online /<?WindowsGadgetPlatform?>-Feature /FeatureName:"WindowsGadgetPlatform" /NoRestart',
'dism /Online /<?WMISNMPProvider?>-Feature /FeatureName:"WMISnmpProvider" /NoRestart',
'dism /Online /<?XPSServices?>-Feature /FeatureName:"Printing-XPSServices-Features" /NoRestart',
'dism /Online /<?XPSViewer?>-Feature /FeatureName:"Xps-Foundation-Xps-Viewer" /NoRestart',
'echo Windows Features have now been configured.',
'@echo off',
'SET /P QUESTION=Reboot computer now? (Y/N):',
'If /I %QUESTION%==Y goto reboot',
'echo Will not reboot. Now exiting command prompt.',
'timeout /t 5',
'exit',

':reboot',
'shutdown -r -t 5',
].join('\r\n');

function update() {
  var variables = {

		'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
		'Architecture': $('#Architecture').val(),
		'ChessTitans': $('#Chess').val(),
		'FreeCell': $('#FreeCell').val(),
		'InboxGames': $('#InboxGames').val(),
		'InternetGames': $('#InternetGames').val(),
		'Hearts': $('#Hearts').val(),
		'IndexingService': $('#Indexing-Service-Package').val(),
		'InternetBackgammon': $('#InternetBackgammon').val(),
		'InternetCheckers': $('#InternetCheckers').val(),
		'InternetExplorer8': $('#Internet-Explorer-Optional').val(),
		'InternetPrintingClient': $('#Printing-Foundation-InternetPrinting-Client').val(),
		'InternetSpades': $('#InternetSpades').val(),
		'LPDPrintService': $('#Printing-Foundation-LPDPrintService').val(),
		'LPRPortMonitor': $('#Printing-Foundation-LPRPortMonitor').val(),
		'MahjongTitans': $('#Shanghai').val(),
		'MediaFeatures': $('#MediaPlayback').val(),
		'NetFx3': $('#NetFx3').val(),
		'Minesweeper': $('#Minesweeper').val(),
		'MoreGames': $('#MoreGames').val(),
		'PrintServices': $('#Printing-Foundation-Features').val(),
		'PurblePlace': $('#PurblePlace').val(),
		'RASCMAKfeature': $('#RasCMAK').val(),
		'RIPListener': $('#RasRip').val(),
		'ScanManagement': $('#ScanManagementConsole').val(),
		'SimpleTCPIPservices': $('#SimpleTCP').val(),
		'SNMPFeature': $('#SNMP').val(),
		'Solitaire': $('#Solitaire').val(),
		'SpiderSolitaire': $('#SpiderSolitaire').val(),
		'TabletPCOptionalComponents': $('#TabletPCOC').val(),
		'TelnetClient': $('#TelnetClient').val(),
		'TelnetServer': $('#TelnetServer').val(),
		'TFTPClient': $('#TFTP').val(),
		'WindowsDVDMaker': $('#OpticalMediaDisc').val(),
		'WindowsFaxandScan': $('#FaxServicesClientPackage').val(),
		'WindowsMediaCenter': $('#MediaCenter').val(),
		'WindowsMediaPlayer': $('#WindowsMediaPlayer').val(),
		'WindowsSearch': $('#SearchEngine-Client-Package').val(),
		'WindowsTIFFIFilter': $('#TIFFIFilter').val(),
		'WindowsGadgetPlatform': $('#WindowsGadgetPlatform').val(),
		'WMISNMPProvider': $('#WMISnmpProvider').val(),
		'XPSServices': $('#Printing-XPSServices-Features').val(),
		'XPSViewer': $('#Xps-Foundation-Xps-Viewer').val(),
  };
  
  var newXml = template.replace(/<\?(\w+)\?>/g,
    function(match, name) {
      return variables[name];
    });

  
  $('#ResultXml').val(newXml);
  $('#DownloadLink')
    .attr('href', 'data:text/bat;base64,' + btoa(newXml))
    .attr('download', 'features.bat');
  $('#generated').show();
}

if (!window.btoa) {
  // Source: http://www.koders.com/javascript/fid78168FE1380F7420FB7B7CD8BAEAE58929523C17.aspx
  btoa = function (input) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    
    var result = '';
    var chr1, chr2, chr3;
    var enc1, enc2, enc3, enc4;
    var i = 0;
    
    do {
      chr1 = input.charCodeAt(i++);
      chr2 = input.charCodeAt(i++);
      chr3 = input.charCodeAt(i++);
      
      enc1 = chr1 >> 2;
      enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
      enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
      enc4 = chr3 & 63;
      
      if (isNaN(chr2)) {
        enc3 = enc4 = 64;
      } else if (isNaN(chr3)) {
        enc4 = 64;
      }
      
      result += chars.charAt(enc1) + chars.charAt(enc2) + chars.charAt(enc3) + chars.charAt(enc4);
    } while (i < input.length);
      
    return result;
  };
}

function caps(id){
    document.getElementById(id).value = document.getElementById(id).value.toUpperCase();
}
}
/*
     FILE ARCHIVED ON 20:20:03 Sep 18, 2020 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 09:34:13 Jan 16, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.524
  exclusion.robots: 0.045
  exclusion.robots.policy: 0.036
  esindex: 0.008
  cdx.remote: 56.101
  LoadShardBlock: 678.457 (3)
  PetaboxLoader3.datanode: 683.954 (4)
  load_resource: 88.935
  PetaboxLoader3.resolve: 57.756
*/