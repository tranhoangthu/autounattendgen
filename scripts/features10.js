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
	$('#DirectPlay').click(update);
	$('#FaxServicesClientPackage').click(update);
	$('#InternetExplorerOptional').click(update);
	$('#LegacyComponents').click(update);
	$('#MediaPlayback').click(update);
	$('#MicrosoftHyperVAll').click(update);
	$('#MicrosoftHyperVManagementClients').click(update);
	$('#MicrosoftHyperVManagementPowerShell').click(update);
	$('#MicrosoftHyperVToolsAll').click(update);
	$('#PrintingFoundationFeatures').click(update);
	$('#PrintingFoundationInternetPrintingClient').click(update);
	$('#PrintingFoundationLPDPrintService').click(update);
	$('#PrintingFoundationLPRPortMonitor').click(update);
	$('#PrintingPrintToPDFServicesFeatures').click(update);
	$('#PrintingXPSServicesFeatures').click(update);
	$('#ScanManagementConsole').click(update);
	$('#SearchEngineClient-Package').click(update);
	$('#TelnetClient').click(update);
	$('#TFTP').click(update);
	$('#TIFFIFilter').click(update);
	$('#WindowsMediaPlayer').click(update);
	$('#WorkFoldersClient').click(update);
	$('#XpsFoundationXpsViewer').click(update);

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
'dism /Online /<?DirectPlay?>-Feature /FeatureName:"DirectPlay" /NoRestart',
'dism /Online /<?FaxServicesClientPackage?>-Feature /FeatureName:"FaxServicesClientPackage" /NoRestart',
'dism /Online /<?InternetExplorerOptional?>-Feature /FeatureName:"Internet-Explorer-Optional-<?Architecture?>" /NoRestart',
'dism /Online /<?LegacyComponents?>-Feature /FeatureName:"LegacyComponents" /NoRestart',
'dism /Online /<?MediaPlayback?>-Feature /FeatureName:"MediaPlayback" /NoRestart',
'dism /Online /<?MicrosoftHyperVAll?>-Feature /FeatureName:"Microsoft-Hyper-V-All" /NoRestart',
'dism /Online /<?MicrosoftHyperVManagementClients?>-Feature /FeatureName:"Microsoft-Hyper-V-Management-Clients" /NoRestart',
'dism /Online /<?MicrosoftHyperVManagementPowerShell?>-Feature /FeatureName:"Microsoft-Hyper-V-Management-PowerShell" /NoRestart',
'dism /Online /<?MicrosoftHyperVToolsAll?>-Feature /FeatureName:"Microsoft-Hyper-V-Tools-All" /NoRestart',
'dism /Online /<?PrintingFoundationFeatures?>-Feature /FeatureName:"Printing-Foundation-Features" /NoRestart',
'dism /Online /<?PrintingFoundationInternetPrintingClient?>-Feature /FeatureName:"Printing-Foundation-InternetPrinting-Client" /NoRestart',
'dism /Online /<?PrintingFoundationLPDPrintService?>-Feature /FeatureName:"Printing-Foundation-LPDPrintService" /NoRestart',
'dism /Online /<?PrintingFoundationLPRPortMonitor?>-Feature /FeatureName:"Printing-Foundation-LPRPortMonitor" /NoRestart',
'dism /Online /<?PrintingPrintToPDFServicesFeatures?>-Feature /FeatureName:"Printing-PrintToPDFServices-Features" /NoRestart',
'dism /Online /<?PrintingXPSServicesFeatures?>-Feature /FeatureName:"Printing-XPSServices-Features" /NoRestart',
'dism /Online /<?ScanManagementConsole?>-Feature /FeatureName:"ScanManagementConsole" /NoRestart',
'dism /Online /<?SearchEngineClientPackage?>-Feature /FeatureName:"SearchEngine-Client-Package" /NoRestart',
'dism /Online /<?TelnetClient?>-Feature /FeatureName:"TelnetClient" /NoRestart',
'dism /Online /<?TFTP?>-Feature /FeatureName:"TFTP" /NoRestart',
'dism /Online /<?TIFFIFilter?>-Feature /FeatureName:"TIFFIFilter" /NoRestart',
'dism /Online /<?WindowsMediaPlayer?>-Feature /FeatureName:"WindowsMediaPlayer" /NoRestart',
'dism /Online /<?WorkFoldersClient?>-Feature /FeatureName:"WorkFolders-Client" /NoRestart',
'dism /Online /<?XpsFoundationXpsViewer?>-Feature /FeatureName:"Xps-Foundation-Xps-Viewer" /NoRestart',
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
		'DirectPlay': $('#DirectPlay').val(),
		'FaxServicesClientPackage': $('#FaxServicesClientPackage').val(),
		'InternetExplorerOptional': $('#InternetExplorerOptional').val(),
		'LegacyComponents': $('#LegacyComponents').val(),
		'MediaPlayback': $('#MediaPlayback').val(),
		'MicrosoftHyperVAll': $('#MicrosoftHyperVAll').val(),
		'MicrosoftHyperVManagementClients': $('#MicrosoftHyperVManagementClients').val(),
		'MicrosoftHyperVManagementPowerShell': $('#MicrosoftHyperVManagementPowerShell').val(),
		'MicrosoftHyperVToolsAll': $('#MicrosoftHyperVToolsAll').val(),
		'PrintingFoundationFeatures': $('#PrintingFoundationFeatures').val(),
		'PrintingFoundationInternetPrintingClient': $('#PrintingFoundationInternetPrintingClient').val(),
		'PrintingFoundationLPDPrintService': $('#PrintingFoundationLPDPrintService').val(),
		'PrintingFoundationLPRPortMonitor': $('#PrintingFoundationLPRPortMonitor').val(),
		'PrintingPrintToPDFServicesFeatures': $('#PrintingPrintToPDFServicesFeatures').val(),
		'PrintingXPSServicesFeatures': $('#PrintingXPSServicesFeatures').val(),
		'ScanManagementConsole': $('#ScanManagementConsole').val(),
		'SearchEngineClientPackage': $('#SearchEngineClientPackage').val(),
		'TelnetClient': $('#TelnetClient').val(),
		'TFTP': $('#TFTP').val(),
		'TIFFIFilter': $('#TIFFIFilter').val(),
		'WindowsMediaPlayer': $('#WindowsMediaPlayer').val(),
		'WorkFoldersClient': $('#WorkFoldersClient').val(),
		'XpsFoundationXpsViewer': $('#XpsFoundationXpsViewer').val()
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
     FILE ARCHIVED ON 01:15:11 Oct 04, 2024 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 09:32:44 Jan 16, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.446
  exclusion.robots: 0.016
  exclusion.robots.policy: 0.007
  esindex: 0.008
  cdx.remote: 315.628
  LoadShardBlock: 185.24 (3)
  PetaboxLoader3.datanode: 279.143 (5)
  PetaboxLoader3.resolve: 525.861 (3)
  load_resource: 673.487 (2)
*/