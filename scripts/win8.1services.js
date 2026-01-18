$(function () {
	$('#Location').click(update);
	$('#Comments').click(update);
	$('#Arch').click(update);
	$('#AxInstSV').click(update);
	$('#AppReadiness').click(update);
	$('#AeLookupSvc').click(update);
	$('#AppIDSvc').click(update);
	$('#Appinfo').click(update);
	$('#ALG').click(update);
	$('#AppMgmt').click(update);
	$('#AppXSvc').click(update);
	$('#BITS').click(update);
	$('#BrokerInfrastructure').click(update);
	$('#BFE').click(update);
	$('#BDESVC').click(update);
	$('#wbengine').click(update);
	$('#bthserv').click(update);
	$('#PeerDistSvc').click(update);
	$('#CertPropSvc').click(update);
	$('#KeyIso').click(update);
	$('#EventSystem').click(update);
	$('#COMSysApp').click(update);
	$('#Browser').click(update);
	$('#VaultSvc').click(update);
	$('#CryptSvc').click(update);
	$('#DcomLaunch').click(update);
	$('#DeviceAssociationService').click(update);
	$('#DeviceInstall').click(update);
	$('#DsmSvc').click(update);
	$('#Dhcp').click(update);
	$('#DPS').click(update);
	$('#WdiServiceHost').click(update);
	$('#WdiSystemHost').click(update);
	$('#TrkWks').click(update);
	$('#MSDTC').click(update);
	$('#Dnscache').click(update);
	$('#EFS').click(update);
	$('#EapHost').click(update);
	$('#WPCSvc').click(update);
	$('#Fax').click(update);
	$('#fhsvc').click(update);
	$('#fdPHost').click(update);
	$('#FDResPub').click(update);
	$('#gpsvc').click(update);
	$('#hkmsvc').click(update);
	$('#HomeGroupListener').click(update);
	$('#HomeGroupProvider').click(update);
	$('#hidserv').click(update);
	$('#vmickvpexchange').click(update);
	$('#vmicguestinterface').click(update);
	$('#vmicshutdown').click(update);
	$('#vmicheartbeat').click(update);
	$('#vmicrdv').click(update);
	$('#vmictimesync').click(update);
	$('#vmicvss').click(update);
	$('#IKEEXT').click(update);
	$('#UI0Detect').click(update);
	$('#SharedAccess').click(update);
	$('#IEEtwCollectorService').click(update);
	$('#iphlpsvc').click(update);
	$('#PolicyAgent').click(update);
	$('#KtmRm').click(update);
	$('#lltdsvc').click(update);
	$('#LSM').click(update);
	$('#wlidsvc').click(update);
	$('#MSiSCSI').click(update);
	$('#MsKeyboardFilter').click(update);
	$('#swprv').click(update);
	$('#smphost').click(update);
	$('#MMCSS').click(update);
	$('#NetTcpPortSharing').click(update);
	$('#Netlogon').click(update);
	$('#napagent').click(update);
	$('#NcdAutoSetup').click(update);
	$('#NcbService').click(update);
	$('#Netman').click(update);
	$('#NcaSvc').click(update);
	$('#netprofm').click(update);
	$('#NlaSvc').click(update);
	$('#nsi').click(update);
	$('#CscService').click(update);
	$('#defragsvc').click(update);
	$('#PNRPsvc').click(update);
	$('#p2psvc').click(update);
	$('#p2pimsvc').click(update);
	$('#pla').click(update);
	$('#PlugPlay').click(update);
	$('#PNRPAutoReg').click(update);
	$('#WPDBusEnum').click(update);
	$('#Power').click(update);
	$('#Spooler').click(update);
	$('#PrintNotify').click(update);
	$('#wercplsupport').click(update);
	$('#PcaSvc').click(update);
	$('#QWAVE').click(update);
	$('#RasAuto').click(update);
	$('#RasMan').click(update);
	$('#SessionEnv').click(update);
	$('#TermService').click(update);
	$('#UmRdpService').click(update);
	$('#RpcSs').click(update);
	$('#RpcLocator').click(update);
	$('#RemoteRegistry').click(update);
	$('#RemoteAccess').click(update);
	$('#RpcEptMapper').click(update);
	$('#seclogon').click(update);
	$('#SstpSvc').click(update);
	$('#SamSs').click(update);
	$('#wscsvc').click(update);
	$('#SensrSvc').click(update);
	$('#LanmanServer').click(update);
	$('#ShellHWDetection').click(update);
	$('#SCardSvr').click(update);
	$('#ScDeviceEnum').click(update);
	$('#SCPolicySvc').click(update);
	$('#SNMPTRAP').click(update);
	$('#sppsvc').click(update);
	$('#svsvc').click(update);
	$('#SSDPSRV').click(update);
	$('#WiaRpc').click(update);
	$('#StorSvc').click(update);
	$('#SysMain').click(update);
	$('#SENS').click(update);
	$('#SystemEventsBroker').click(update);
	$('#Schedule').click(update);
	$('#lmhosts').click(update);
	$('#TapiSrv').click(update);
	$('#Themes').click(update);
	$('#THREADORDER').click(update);
	$('#TimeBroker').click(update);
	$('#TabletInputService').click(update);
	$('#upnphost').click(update);
	$('#ProfSvc').click(update);
	$('#vds').click(update);
	$('#VSS').click(update);
	$('#WebClient').click(update);
	$('#AudioSrv').click(update);
	$('#AudioEndpointBuilder').click(update);
	$('#WbioSrvc').click(update);
	$('#WcsPlugInService').click(update);
	$('#wcncsvc').click(update);
	$('#Wcmsvc').click(update);
	$('#WdNisSvc').click(update);
	$('#WinDefend').click(update);
	$('#wudfsvc').click(update);
	$('#WEPHOSTSVC').click(update);
	$('#WerSvc').click(update);
	$('#Wecsvc').click(update);
	$('#EventLog').click(update);
	$('#MpsSvc').click(update);
	$('#FontCache').click(update);
	$('#StiSvc').click(update);
	$('#msiserver').click(update);
	$('#lfsvc').click(update);
	$('#Winmgmt').click(update);
	$('#TrustedInstaller').click(update);
	$('#WinRM').click(update);
	$('#WSService').click(update);
	$('#W32Time').click(update);
	$('#wuauserv').click(update);
	$('#WinHttpAutoProxySvc').click(update);
	$('#dot3svc').click(update);
	$('#Wlansvc').click(update);
	$('#wmiApSrv').click(update);
	$('#LanmanWorkstation').click(update);
	$('#WwanSvc').click(update);

  update();
});


var template = [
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
'',
'echo Now configuring services.',
'sc config "AxInstSV" start= <?AxInstSV?>',
'sc config "AppReadiness" start= <?AppReadiness?>',
'sc config "AeLookupSvc" start= <?AeLookupSvc?>',
'sc config "AppIDSvc" start= <?AppIDSvc?>',
'sc config "Appinfo" start= <?Appinfo?>',
'sc config "ALG" start= <?ALG?>',
'sc config "AppMgmt" start= <?AppMgmt?>',
'sc config "AppXSvc" start= <?AppXSvc?>',
'sc config "BITS" start= <?BITS?>',
'sc config "BrokerInfrastructure" start= <?BrokerInfrastructure?>',
'sc config "BFE" start= <?BFE?>',
'sc config "BDESVC" start= <?BDESVC?>',
'sc config "wbengine" start= <?wbengine?>',
'sc config "bthserv" start= <?bthserv?>',
'sc config "PeerDistSvc" start= <?PeerDistSvc?>',
'sc config "CertPropSvc" start= <?CertPropSvc?>',
'sc config "KeyIso" start= <?KeyIso?>',
'sc config "EventSystem" start= <?EventSystem?>',
'sc config "COMSysApp" start= <?COMSysApp?>',
'sc config "Browser" start= <?Browser?>',
'sc config "VaultSvc" start= <?VaultSvc?>',
'sc config "CryptSvc" start= <?CryptSvc?>',
'sc config "DcomLaunch" start= <?DcomLaunch?>',
'sc config "DeviceAssociationService" start= <?DeviceAssociationService?>',
'sc config "DeviceInstall" start= <?DeviceInstall?>',
'sc config "DsmSvc" start= <?DsmSvc?>',
'sc config "Dhcp" start= <?Dhcp?>',
'sc config "DPS" start= <?DPS?>',
'sc config "WdiServiceHost" start= <?WdiServiceHost?>',
'sc config "WdiSystemHost" start= <?WdiSystemHost?>',
'sc config "TrkWks" start= <?TrkWks?>',
'sc config "MSDTC" start= <?MSDTC?>',
'sc config "Dnscache" start= <?Dnscache?>',
'sc config "EFS" start= <?EFS?>',
'sc config "EapHost" start= <?EapHost?>',
'sc config "WPCSvc" start= <?WPCSvc?>',
'sc config "Fax" start= <?Fax?>',
'sc config "fhsvc" start= <?fhsvc?>',
'sc config "fdPHost" start= <?fdPHost?>',
'sc config "FDResPub" start= <?FDResPub?>',
'sc config "gpsvc" start= <?gpsvc?>',
'sc config "hkmsvc" start= <?hkmsvc?>',
'sc config "HomeGroupListener" start= <?HomeGroupListener?>',
'sc config "HomeGroupProvider" start= <?HomeGroupProvider?>',
'sc config "hidserv" start= <?hidserv?>',
'sc config "vmickvpexchange" start= <?vmickvpexchange?>',
'sc config "vmicguestinterface" start= <?vmicguestinterface?>',
'sc config "vmicshutdown" start= <?vmicshutdown?>',
'sc config "vmicheartbeat" start= <?vmicheartbeat?>',
'sc config "vmicrdv" start= <?vmicrdv?>',
'sc config "vmictimesync" start= <?vmictimesync?>',
'sc config "vmicvss" start= <?vmicvss?>',
'sc config "IKEEXT" start= <?IKEEXT?>',
'sc config "UI0Detect" start= <?UI0Detect?>',
'sc config "SharedAccess" start= <?SharedAccess?>',
'sc config "IEEtwCollectorService" start= <?IEEtwCollectorService?>',
'sc config "iphlpsvc" start= <?iphlpsvc?>',
'sc config "PolicyAgent" start= <?PolicyAgent?>',
'sc config "KtmRm" start= <?KtmRm?>',
'sc config "lltdsvc" start= <?lltdsvc?>',
'sc config "LSM" start= <?LSM?>',
'sc config "wlidsvc" start= <?wlidsvc?>',
'sc config "MSiSCSI" start= <?MSiSCSI?>',
'sc config "MsKeyboardFilter" start= <?MsKeyboardFilter?>',
'sc config "swprv" start= <?swprv?>',
'sc config "smphost" start= <?smphost?>',
'sc config "MMCSS" start= <?MMCSS?>',
'sc config "NetTcpPortSharing" start= <?NetTcpPortSharing?>',
'sc config "Netlogon" start= <?Netlogon?>',
'sc config "napagent" start= <?napagent?>',
'sc config "NcdAutoSetup" start= <?NcdAutoSetup?>',
'sc config "NcbService" start= <?NcbService?>',
'sc config "Netman" start= <?Netman?>',
'sc config "NcaSvc" start= <?NcaSvc?>',
'sc config "netprofm" start= <?netprofm?>',
'sc config "NlaSvc" start= <?NlaSvc?>',
'sc config "nsi" start= <?nsi?>',
'sc config "CscService" start= <?CscService?>',
'sc config "defragsvc" start= <?defragsvc?>',
'sc config "PNRPsvc" start= <?PNRPsvc?>',
'sc config "p2psvc" start= <?p2psvc?>',
'sc config "p2pimsvc" start= <?p2pimsvc?>',
'sc config "pla" start= <?pla?>',
'sc config "PlugPlay" start= <?PlugPlay?>',
'sc config "PNRPAutoReg" start= <?PNRPAutoReg?>',
'sc config "WPDBusEnum" start= <?WPDBusEnum?>',
'sc config "Power" start= <?Power?>',
'sc config "Spooler" start= <?Spooler?>',
'sc config "PrintNotify" start= <?PrintNotify?>',
'sc config "wercplsupport" start= <?wercplsupport?>',
'sc config "PcaSvc" start= <?PcaSvc?>',
'sc config "QWAVE" start= <?QWAVE?>',
'sc config "RasAuto" start= <?RasAuto?>',
'sc config "RasMan" start= <?RasMan?>',
'sc config "SessionEnv" start= <?SessionEnv?>',
'sc config "TermService" start= <?TermService?>',
'sc config "UmRdpService" start= <?UmRdpService?>',
'sc config "RpcSs" start= <?RpcSs?>',
'sc config "RpcLocator" start= <?RpcLocator?>',
'sc config "RemoteRegistry" start= <?RemoteRegistry?>',
'sc config "RemoteAccess" start= <?RemoteAccess?>',
'sc config "RpcEptMapper" start= <?RpcEptMapper?>',
'sc config "seclogon" start= <?seclogon?>',
'sc config "SstpSvc" start= <?SstpSvc?>',
'sc config "SamSs" start= <?SamSs?>',
'sc config "wscsvc" start= <?wscsvc?>',
'sc config "SensrSvc" start= <?SensrSvc?>',
'sc config "LanmanServer" start= <?LanmanServer?>',
'sc config "ShellHWDetection" start= <?ShellHWDetection?>',
'sc config "SCardSvr" start= <?SCardSvr?>',
'sc config "ScDeviceEnum" start= <?ScDeviceEnum?>',
'sc config "SCPolicySvc" start= <?SCPolicySvc?>',
'sc config "SNMPTRAP" start= <?SNMPTRAP?>',
'sc config "sppsvc" start= <?sppsvc?>',
'sc config "svsvc" start= <?svsvc?>',
'sc config "SSDPSRV" start= <?SSDPSRV?>',
'sc config "WiaRpc" start= <?WiaRpc?>',
'sc config "StorSvc" start= <?StorSvc?>',
'sc config "SysMain" start= <?SysMain?>',
'sc config "SENS" start= <?SENS?>',
'sc config "SystemEventsBroker" start= <?SystemEventsBroker?>',
'sc config "Schedule" start= <?Schedule?>',
'sc config "lmhosts" start= <?lmhosts?>',
'sc config "TapiSrv" start= <?TapiSrv?>',
'sc config "Themes" start= <?Themes?>',
'sc config "THREADORDER" start= <?THREADORDER?>',
'sc config "TimeBroker" start= <?TimeBroker?>',
'sc config "TabletInputService" start= <?TabletInputService?>',
'sc config "upnphost" start= <?upnphost?>',
'sc config "ProfSvc" start= <?ProfSvc?>',
'sc config "vds" start= <?vds?>',
'sc config "VSS" start= <?VSS?>',
'sc config "WebClient" start= <?WebClient?>',
'sc config "AudioSrv" start= <?AudioSrv?>',
'sc config "AudioEndpointBuilder" start= <?AudioEndpointBuilder?>',
'sc config "WbioSrvc" start= <?WbioSrvc?>',
'sc config "WcsPlugInService" start= <?WcsPlugInService?>',
'sc config "wcncsvc" start= <?wcncsvc?>',
'sc config "Wcmsvc" start= <?Wcmsvc?>',
'sc config "WdNisSvc" start= <?WdNisSvc?>',
'sc config "WinDefend" start= <?WinDefend?>',
'sc config "wudfsvc" start= <?wudfsvc?>',
'sc config "WEPHOSTSVC" start= <?WEPHOSTSVC?>',
'sc config "WerSvc" start= <?WerSvc?>',
'sc config "Wecsvc" start= <?Wecsvc?>',
'sc config "EventLog" start= <?EventLog?>',
'sc config "MpsSvc" start= <?MpsSvc?>',
'sc config "FontCache" start= <?FontCache?>',
'sc config "StiSvc" start= <?StiSvc?>',
'sc config "msiserver" start= <?msiserver?>',
'sc config "lfsvc" start= <?lfsvc?>',
'sc config "Winmgmt" start= <?Winmgmt?>',
'sc config "TrustedInstaller" start= <?TrustedInstaller?>',
'sc config "WinRM" start= <?WinRM?>',
'sc config "WSService" start= <?WSService?>',
'sc config "W32Time" start= <?W32Time?>',
'sc config "wuauserv" start= <?wuauserv?>',
'sc config "WinHttpAutoProxySvc" start= <?WinHttpAutoProxySvc?>',
'sc config "dot3svc" start= <?dot3svc?>',
'sc config "Wlansvc" start= <?Wlansvc?>',
'sc config "wmiApSrv" start= <?wmiApSrv?>',
'sc config "LanmanWorkstation" start= <?LanmanWorkstation?>',
'sc config "WwanSvc" start= <?WwanSvc?>',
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
	'Arch': $('#Arch').val(),
	'AxInstSV': $('#AxInstSV').val(),
	'AppReadiness': $('#AppReadiness').val(),
	'AeLookupSvc': $('#AeLookupSvc').val(),
	'AppIDSvc': $('#AppIDSvc').val(),
	'Appinfo': $('#Appinfo').val(),
	'ALG': $('#ALG').val(),
	'AppMgmt': $('#AppMgmt').val(),
	'AppXSvc': $('#AppXSvc').val(),
	'BITS': $('#BITS').val(),
	'BrokerInfrastructure': $('#BrokerInfrastructure').val(),
	'BFE': $('#BFE').val(),
	'BDESVC': $('#BDESVC').val(),
	'wbengine': $('#wbengine').val(),
	'bthserv': $('#bthserv').val(),
	'PeerDistSvc': $('#PeerDistSvc').val(),
	'CertPropSvc': $('#CertPropSvc').val(),
	'KeyIso': $('#KeyIso').val(),
	'EventSystem': $('#EventSystem').val(),
	'COMSysApp': $('#COMSysApp').val(),
	'Browser': $('#Browser').val(),
	'VaultSvc': $('#VaultSvc').val(),
	'CryptSvc': $('#CryptSvc').val(),
	'DcomLaunch': $('#DcomLaunch').val(),
	'DeviceAssociationService': $('#DeviceAssociationService').val(),
	'DeviceInstall': $('#DeviceInstall').val(),
	'DsmSvc': $('#DsmSvc').val(),
	'Dhcp': $('#Dhcp').val(),
	'DPS': $('#DPS').val(),
	'WdiServiceHost': $('#WdiServiceHost').val(),
	'WdiSystemHost': $('#WdiSystemHost').val(),
	'TrkWks': $('#TrkWks').val(),
	'MSDTC': $('#MSDTC').val(),
	'Dnscache': $('#Dnscache').val(),
	'EFS': $('#EFS').val(),
	'EapHost': $('#EapHost').val(),
	'WPCSvc': $('#WPCSvc').val(),
	'Fax': $('#Fax').val(),
	'fhsvc': $('#fhsvc').val(),
	'fdPHost': $('#fdPHost').val(),
	'FDResPub': $('#FDResPub').val(),
	'gpsvc': $('#gpsvc').val(),
	'hkmsvc': $('#hkmsvc').val(),
	'HomeGroupListener': $('#HomeGroupListener').val(),
	'HomeGroupProvider': $('#HomeGroupProvider').val(),
	'hidserv': $('#hidserv').val(),
	'vmickvpexchange': $('#vmickvpexchange').val(),
	'vmicguestinterface': $('#vmicguestinterface').val(),
	'vmicshutdown': $('#vmicshutdown').val(),
	'vmicheartbeat': $('#vmicheartbeat').val(),
	'vmicrdv': $('#vmicrdv').val(),
	'vmictimesync': $('#vmictimesync').val(),
	'vmicvss': $('#vmicvss').val(),
	'IKEEXT': $('#IKEEXT').val(),
	'UI0Detect': $('#UI0Detect').val(),
	'SharedAccess': $('#SharedAccess').val(),
	'IEEtwCollectorService': $('#IEEtwCollectorService').val(),
	'iphlpsvc': $('#iphlpsvc').val(),
	'PolicyAgent': $('#PolicyAgent').val(),
	'KtmRm': $('#KtmRm').val(),
	'lltdsvc': $('#lltdsvc').val(),
	'LSM': $('#LSM').val(),
	'wlidsvc': $('#wlidsvc').val(),
	'MSiSCSI': $('#MSiSCSI').val(),
	'MsKeyboardFilter': $('#MsKeyboardFilter').val(),
	'swprv': $('#swprv').val(),
	'smphost': $('#smphost').val(),
	'MMCSS': $('#MMCSS').val(),
	'NetTcpPortSharing': $('#NetTcpPortSharing').val(),
	'Netlogon': $('#Netlogon').val(),
	'napagent': $('#napagent').val(),
	'NcdAutoSetup': $('#NcdAutoSetup').val(),
	'NcbService': $('#NcbService').val(),
	'Netman': $('#Netman').val(),
	'NcaSvc': $('#NcaSvc').val(),
	'netprofm': $('#netprofm').val(),
	'NlaSvc': $('#NlaSvc').val(),
	'nsi': $('#nsi').val(),
	'CscService': $('#CscService').val(),
	'defragsvc': $('#defragsvc').val(),
	'PNRPsvc': $('#PNRPsvc').val(),
	'p2psvc': $('#p2psvc').val(),
	'p2pimsvc': $('#p2pimsvc').val(),
	'pla': $('#pla').val(),
	'PlugPlay': $('#PlugPlay').val(),
	'PNRPAutoReg': $('#PNRPAutoReg').val(),
	'WPDBusEnum': $('#WPDBusEnum').val(),
	'Power': $('#Power').val(),
	'Spooler': $('#Spooler').val(),
	'PrintNotify': $('#PrintNotify').val(),
	'wercplsupport': $('#wercplsupport').val(),
	'PcaSvc': $('#PcaSvc').val(),
	'QWAVE': $('#QWAVE').val(),
	'RasAuto': $('#RasAuto').val(),
	'RasMan': $('#RasMan').val(),
	'SessionEnv': $('#SessionEnv').val(),
	'TermService': $('#TermService').val(),
	'UmRdpService': $('#UmRdpService').val(),
	'RpcSs': $('#RpcSs').val(),
	'RpcLocator': $('#RpcLocator').val(),
	'RemoteRegistry': $('#RemoteRegistry').val(),
	'RemoteAccess': $('#RemoteAccess').val(),
	'RpcEptMapper': $('#RpcEptMapper').val(),
	'seclogon': $('#seclogon').val(),
	'SstpSvc': $('#SstpSvc').val(),
	'SamSs': $('#SamSs').val(),
	'wscsvc': $('#wscsvc').val(),
	'SensrSvc': $('#SensrSvc').val(),
	'LanmanServer': $('#LanmanServer').val(),
	'ShellHWDetection': $('#ShellHWDetection').val(),
	'SCardSvr': $('#SCardSvr').val(),
	'ScDeviceEnum': $('#ScDeviceEnum').val(),
	'SCPolicySvc': $('#SCPolicySvc').val(),
	'SNMPTRAP': $('#SNMPTRAP').val(),
	'sppsvc': $('#sppsvc').val(),
	'svsvc': $('#svsvc').val(),
	'SSDPSRV': $('#SSDPSRV').val(),
	'WiaRpc': $('#WiaRpc').val(),
	'StorSvc': $('#StorSvc').val(),
	'SysMain': $('#SysMain').val(),
	'SENS': $('#SENS').val(),
	'SystemEventsBroker': $('#SystemEventsBroker').val(),
	'Schedule': $('#Schedule').val(),
	'lmhosts': $('#lmhosts').val(),
	'TapiSrv': $('#TapiSrv').val(),
	'Themes': $('#Themes').val(),
	'THREADORDER': $('#THREADORDER').val(),
	'TimeBroker': $('#TimeBroker').val(),
	'TabletInputService': $('#TabletInputService').val(),
	'upnphost': $('#upnphost').val(),
	'ProfSvc': $('#ProfSvc').val(),
	'vds': $('#vds').val(),
	'VSS': $('#VSS').val(),
	'WebClient': $('#WebClient').val(),
	'AudioSrv': $('#AudioSrv').val(),
	'AudioEndpointBuilder': $('#AudioEndpointBuilder').val(),
	'WbioSrvc': $('#WbioSrvc').val(),
	'WcsPlugInService': $('#WcsPlugInService').val(),
	'wcncsvc': $('#wcncsvc').val(),
	'Wcmsvc': $('#Wcmsvc').val(),
	'WdNisSvc': $('#WdNisSvc').val(),
	'WinDefend': $('#WinDefend').val(),
	'wudfsvc': $('#wudfsvc').val(),
	'WEPHOSTSVC': $('#WEPHOSTSVC').val(),
	'WerSvc': $('#WerSvc').val(),
	'Wecsvc': $('#Wecsvc').val(),
	'EventLog': $('#EventLog').val(),
	'MpsSvc': $('#MpsSvc').val(),
	'FontCache': $('#FontCache').val(),
	'StiSvc': $('#StiSvc').val(),
	'msiserver': $('#msiserver').val(),
	'lfsvc': $('#lfsvc').val(),
	'Winmgmt': $('#Winmgmt').val(),
	'TrustedInstaller': $('#TrustedInstaller').val(),
	'WinRM': $('#WinRM').val(),
	'WSService': $('#WSService').val(),
	'W32Time': $('#W32Time').val(),
	'wuauserv': $('#wuauserv').val(),
	'WinHttpAutoProxySvc': $('#WinHttpAutoProxySvc').val(),
	'dot3svc': $('#dot3svc').val(),
	'Wlansvc': $('#Wlansvc').val(),
	'wmiApSrv': $('#wmiApSrv').val(),
	'LanmanWorkstation': $('#LanmanWorkstation').val(),
	'WwanSvc': $('#WwanSvc').val()
	};
  
  var newXml = template.replace(/<\?(\w+)\?>/g,
    function(match, name) {
      return variables[name];
    });

  
  $('#ResultXml').val(newXml);
  $('#DownloadLink')
    .attr('href', 'data:text/bat;base64,' + btoa(newXml))
    .attr('download', 'services.bat');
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