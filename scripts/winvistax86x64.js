$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#ProductKey1').click(update);
  $('#ProductKey2').click(update);
  $('#ProductKey3').click(update);
  $('#ProductKey4').click(update);
  $('#ProductKey5').click(update);
  $('#EnableFirewall').click(update);
  $('#SkipAutoActivation').click(update);
  $('#SkipRearm').click(update);
  $('#AcceptEULA').click(update);
  $('#SetupUILanguage').click(update);
  $('#FullName').click(update);
  $('#ComputerName').click(update);
  $('#InputLocale').click(update);
  $('#UserLocale').click(update);
  $('#TimeZone').click(update);
  $('#UILanguage').click(update);
  $('#NetworkLocation').click(update);
  $('#ProtectComputer').click(update);
  $('#HideEULA').click(update);
  $('#DaylightSettings').click(update);
  $('#MachineOOBE').click(update);
  $('#UserOOBE').click(update);
  $('#WipeDisk').click(update);
  $('#InstallDisk').click(update);
  $('#MainPartition').click(update);
  $('#Format').click(update);
  $('#Label').click(update);
  $('#DriveLetter').click(update);
  $('#PartitionOrder').click(update);
  $('#Group').click(update);
  $('#Description').click(update);
  $('#Password').click(update);
  $('#Autologon').click(update);
  $('#EnableUAC').click(update);
  $('#Updates').click(update);
  $('#OrginazationName').click(update);
  $('#ControlPanelView').click(update);
  $('#ControlPanelIconSize').click(update);
  $('#DownloadButton').click(update);
  update();
});


var template = [
'<!--*************************************************',
'Windows Vista Answer File Generator',
'Modify & Prompt with Tr?n Ho�ng Th? | Code on Antigravity',
'',
'',
'Installation Notes',
'Location: <?Location?>',
'Notes: <?Comments?>',
'**************************************************-->',
'',
'<?xml version="1.0" encoding="utf-8"?>',
'<unattend xmlns="urn:schemas-microsoft-com:unattend">',
'<settings pass="windowsPE">',
'<component name="Microsoft-Windows-International-Core-WinPE" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SetupUILanguage>',
'<UILanguage><?SetupUILanguage?><\/UILanguage>',
'<\/SetupUILanguage>',
'<InputLocale><?InputLocale?><\/InputLocale>',
'<SystemLocale><?SetupUILanguage?><\/SystemLocale>',
'<UILanguage><?SetupUILanguage?><\/UILanguage>',
'<UILanguageFallback><?SetupUILanguage?><\/UILanguageFallback>',
'<UserLocale><?SetupUILanguage?><\/UserLocale>',
'<\/component>',
'<component name="Microsoft-Windows-International-Core-WinPE" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SetupUILanguage>',
'<UILanguage><?SetupUILanguage?><\/UILanguage>',
'<\/SetupUILanguage>',
'<InputLocale><?InputLocale?><\/InputLocale>',
'<SystemLocale><?SetupUILanguage?><\/SystemLocale>',
'<UILanguage><?SetupUILanguage?><\/UILanguage>',
'<UILanguageFallback><?SetupUILanguage?><\/UILanguageFallback>',
'<UserLocale><?SetupUILanguage?><\/UserLocale>',
'<\/component>',
'<component name="Microsoft-Windows-Setup" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<DiskConfiguration>',
'<Disk wcm:action="add">',
'<DiskID><?InstallDisk?><\/DiskID>',
'<CreatePartitions>',
'<CreatePartition wcm:action="add">',
'<Order>1<\/Order>',
'<Size>100<\/Size>',
'<Type>Primary<\/Type>',
'<\/CreatePartition>',
'<CreatePartition wcm:action="add">',
'<Order><?PartitionOrder?><\/Order>',
'<Extend>true<\/Extend>',
'<Type>Primary<\/Type>',
'<\/CreatePartition>',
'<\/CreatePartitions>',
'<WillWipeDisk><?WipeDisk?><\/WillWipeDisk>',
'<ModifyPartitions>',
'<ModifyPartition wcm:action="add">',
'<Active>true<\/Active>',
'<Format>NTFS<\/Format>',
'<Order>1<\/Order>',
'<PartitionID>1<\/PartitionID>',
'<Label>System Reserved<\/Label>',
'<\/ModifyPartition>',
'<ModifyPartition wcm:action="add">',
'<Active>true<\/Active>',
'<Format><?Format?><\/Format>',
'<Label><?Label?><\/Label>',
'<Letter><?DriveLetter?><\/Letter>',
'<Order><?PartitionOrder?><\/Order>',
'<PartitionID><?PartitionOrder?><\/PartitionID>',
'<\/ModifyPartition>',
'<\/ModifyPartitions>',
'<\/Disk>',
'<WillShowUI>OnError<\/WillShowUI>',
'<\/DiskConfiguration>',
'<UserData>',
'<AcceptEula><?AcceptEULA?><\/AcceptEula>',
'<FullName><?FullName?><\/FullName>',
'<Organization><?OrginazationName?><\/Organization>',
'<ProductKey>',
'<Key><?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?><\/Key>',
'<\/ProductKey>',
'<\/UserData>',
'<ImageInstall>',
'<OSImage>',
'<InstallTo>',
'<DiskID><?InstallDisk?><\/DiskID>',
'<PartitionID><?PartitionOrder?><\/PartitionID>',
'<\/InstallTo>',
'<WillShowUI>OnError<\/WillShowUI>',
'<InstallToAvailablePartition>false<\/InstallToAvailablePartition>',
'<\/OSImage>',
'<\/ImageInstall>',
'<\/component>',
'<component name="Microsoft-Windows-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<DiskConfiguration>',
'<Disk wcm:action="add">',
'<DiskID><?InstallDisk?><\/DiskID>',
'<CreatePartitions>',
'<CreatePartition wcm:action="add">',
'<Order>1<\/Order>',
'<Size>100<\/Size>',
'<Type>Primary<\/Type>',
'<\/CreatePartition>',
'<CreatePartition wcm:action="add">',
'<Order><?PartitionOrder?><\/Order>',
'<Extend>true<\/Extend>',
'<Type>Primary<\/Type>',
'<\/CreatePartition>',
'<\/CreatePartitions>',
'<WillWipeDisk><?WipeDisk?><\/WillWipeDisk>',
'<ModifyPartitions>',
'<ModifyPartition wcm:action="add">',
'<Active>true<\/Active>',
'<Format>NTFS<\/Format>',
'<Order>1<\/Order>',
'<PartitionID>1<\/PartitionID>',
'<Label>System Reserved<\/Label>',
'<\/ModifyPartition>',
'<ModifyPartition wcm:action="add">',
'<Active>true<\/Active>',
'<Format><?Format?><\/Format>',
'<Label><?Label?><\/Label>',
'<Letter><?DriveLetter?><\/Letter>',
'<Order><?PartitionOrder?><\/Order>',
'<PartitionID><?PartitionOrder?><\/PartitionID>',
'<\/ModifyPartition>',
'<\/ModifyPartitions>',
'<\/Disk>',
'<WillShowUI>OnError<\/WillShowUI>',
'<\/DiskConfiguration>',
'<UserData>',
'<AcceptEula><?AcceptEULA?><\/AcceptEula>',
'<FullName><?FullName?><\/FullName>',
'<Organization><?OrginazationName?><\/Organization>',
'<ProductKey>',
'<Key><?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?><\/Key>',
'<\/ProductKey>',
'<\/UserData>',
'<ImageInstall>',
'<OSImage>',
'<InstallTo>',
'<DiskID><?InstallDisk?><\/DiskID>',
'<PartitionID><?PartitionOrder?><\/PartitionID>',
'<\/InstallTo>',
'<WillShowUI>OnError<\/WillShowUI>',
'<InstallToAvailablePartition>false<\/InstallToAvailablePartition>',
'<\/OSImage>',
'<\/ImageInstall>',
'<\/component>',
'<\/settings>',
'<settings pass="generalize">',
'<component name="Microsoft-Windows-Security-Licensing-SLC" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SkipRearm><?SkipRearm?><\/SkipRearm>',
'<\/component>',
'<component name="Microsoft-Windows-Security-Licensing-SLC" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SkipRearm><?SkipRearm?><\/SkipRearm>',
'<\/component>',
'<\/settings>',
'<settings pass="specialize">',
'<component name="Microsoft-Windows-Security-Licensing-SLC-UX" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SkipAutoActivation><?SkipAutoActivation?><\/SkipAutoActivation>',
'<\/component>',
'<component name="Microsoft-Windows-Security-Licensing-SLC-UX" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SkipAutoActivation><?SkipAutoActivation?><\/SkipAutoActivation>',
'<\/component>',
'<component name="Microsoft-Windows-Shell-Setup" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<ComputerName><?ComputerName?><\/ComputerName>',
'<ProductKey><?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?><\/ProductKey>',
'<TimeZone><?TimeZone?><\/TimeZone>',
'<\/component>',
'<component name="Microsoft-Windows-Shell-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<ComputerName><?ComputerName?><\/ComputerName>',
'<ProductKey><?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?><\/ProductKey>',
'<TimeZone><?TimeZone?><\/TimeZone>',
'<\/component>',
'<\/settings>',
'<settings pass="oobeSystem">',
'<component name="Microsoft-Windows-International-Core" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<InputLocale><?InputLocale?><\/InputLocale>',
'<UILanguage><?UILanguage?><\/UILanguage>',
'<UserLocale><?UILanguage?><\/UserLocale>',
'<\/component>',
'<component name="Microsoft-Windows-International-Core" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<InputLocale><?InputLocale?><\/InputLocale>',
'<UILanguage><?UILanguage?><\/UILanguage>',
'<UserLocale><?UILanguage?><\/UserLocale>',
'<\/component>',
'<component name="Microsoft-Windows-Shell-Setup" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<RegisteredOwner><?FullName?><\/RegisteredOwner>',
'<OOBE>',
'<HideEULAPage><?HideEULA?><\/HideEULAPage>',
'<NetworkLocation><?NetworkLocation?><\/NetworkLocation>',
'<ProtectYourPC><?ProtectComputer?><\/ProtectYourPC>',
'<SkipMachineOOBE><?MachineOOBE?><\/SkipMachineOOBE>',
'<SkipUserOOBE><?UserOOBE?><\/SkipUserOOBE>',
'<\/OOBE>',
'<UserAccounts>',
'<LocalAccounts>',
'<LocalAccount wcm:action="add">',
'<Password>',
'<Value><?Password?><\/Value>',
'<PlainText>true<\/PlainText>',
'<\/Password>',
'<Description><?Description?><\/Description>',
'<DisplayName><?FullName?><\/DisplayName>',
'<Group><?Group?><\/Group>',
'<Name><?FullName?><\/Name>',
'<\/LocalAccount>',
'<\/LocalAccounts>',
'<\/UserAccounts>',
'<AutoLogon>',
'<Password>',
'<Value><?Password?><\/Value>',
'<PlainText>true<\/PlainText>',
'<\/Password>',
'<Enabled><?Autologon?><\/Enabled>',
'<Username><?FullName?><\/Username>',
'<\/AutoLogon>',
'<DisableAutoDaylightTimeSet><?DaylightSettings?><\/DisableAutoDaylightTimeSet>',
'<FirstLogonCommands>',
'<SynchronousCommand wcm:action="add">',
'<Order>1<\/Order>',
'<Description>Disable Auto Updates<\/Description>',
'<CommandLine>reg add "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update" /v AUOptions /t REG_DWORD /d <?Updates?> /f<\/CommandLine>',
'<\/SynchronousCommand>',
'<\/FirstLogonCommands>',
'<\/component>',
'<component name="Microsoft-Windows-Shell-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<RegisteredOwner><?FullName?><\/RegisteredOwner>',
'<OOBE>',
'<HideEULAPage><?HideEULA?><\/HideEULAPage>',
'<NetworkLocation><?NetworkLocation?><\/NetworkLocation>',
'<ProtectYourPC><?ProtectComputer?><\/ProtectYourPC>',
'<SkipMachineOOBE><?MachineOOBE?><\/SkipMachineOOBE>',
'<SkipUserOOBE><?UserOOBE?><\/SkipUserOOBE>',
'<\/OOBE>',
'<UserAccounts>',
'<LocalAccounts>',
'<LocalAccount wcm:action="add">',
'<Password>',
'<Value><?Password?><\/Value>',
'<PlainText>true<\/PlainText>',
'<\/Password>',
'<Description><?Description?><\/Description>',
'<DisplayName><?FullName?><\/DisplayName>',
'<Group><?Group?><\/Group>',
'<Name><?FullName?><\/Name>',
'<\/LocalAccount>',
'<\/LocalAccounts>',
'<\/UserAccounts>',
'<AutoLogon>',
'<Password>',
'<Value><?Password?><\/Value>',
'<PlainText>true<\/PlainText>',
'<\/Password>',
'<Enabled><?Autologon?><\/Enabled>',
'<Username><?FullName?><\/Username>',
'<\/AutoLogon>',
'<DisableAutoDaylightTimeSet><?DaylightSettings?><\/DisableAutoDaylightTimeSet>',
'<FirstLogonCommands>',
'<SynchronousCommand wcm:action="add">',
'<Order>1<\/Order>',
'<Description>Disable Auto Updates<\/Description>',
'<CommandLine>reg add "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update" /v AUOptions /t REG_DWORD /d <?Updates?> /f<\/CommandLine>',
'<\/SynchronousCommand>',
'<SynchronousCommand wcm:action="add">',
'<Description>Control Panel View<\/Description>',
'<Order>2<\/Order>',
'<CommandLine>reg add "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ControlPanel" /v StartupPage /t REG_DWORD /d <?ControlPanelView?> /f<\/CommandLine>',
'<\/SynchronousCommand>',
'<SynchronousCommand wcm:action="add">',
'<Order>3<\/Order>',
'<Description>Control Panel Icon Size<\/Description>',
'<CommandLine>reg add "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ControlPanel" /v AllItemsIconView /t REG_DWORD /d <?ControlPanelIconSize?> /f<\/CommandLine>',
'<\/SynchronousCommand>',
'<\/FirstLogonCommands>',
'<\/component>',
'<\/settings>',
'<\/unattend>',

].join('\r\n');

function update() {
  var variables = {

		'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
		'Arch': $('#Arch').val(),
        'ProductKey1': $('#ProductKey1').val(),
        'ProductKey2': $('#ProductKey2').val(),
        'ProductKey3': $('#ProductKey3').val(),
        'ProductKey4': $('#ProductKey4').val(),
        'ProductKey5': $('#ProductKey5').val(),
		'EnableFirewall': $('#EnableFirewall').val(),
        'SkipProductKey': $('#SkipProductKey').val(),
        'SkipAutoActivation': $('#SkipAutoActivation').val(),
        'SkipRearm': $('#SkipRearm').val(),
        'AcceptEULA': $('#AcceptEULA').val(),
        'SetupUILanguage': $('#SetupUILanguage').val(),
        'FullName': $('#FullName').val(),
        'ComputerName': $('#ComputerName').val(),
        'InputLocale': $('#InputLocale').val(),
        'UserLocale': $('#UserLocale').val(),
        'TimeZone': $('#TimeZone').val(),
        'UILanguage': $('#UILanguage').val(),
        'NetworkLocation': $('#NetworkLocation').val(),
        'ProtectComputer': $('#ProtectComputer').val(),
        'HideEULA': $('#HideEULA').val(),
        'DaylightSettings': $('#DaylightSettings').val(),
        'HideWireless': $('#HideWireless').val(),
        'MachineOOBE': $('#MachineOOBE').val(),
        'UserOOBE': $('#UserOOBE').val(),
        'WipeDisk': $('#WipeDisk').val(),
        'InstallDisk': $('#InstallDisk').val(),
        'MainPartition': $('#MainPartition').val(),
        'Format': $('#Format').val(),
        'Label': $('#Label').val(),
        'DriveLetter': $('#DriveLetter').val(),
        'PartitionOrder': $('#PartitionOrder').val(),
		'Group': $('#Group').val(),
		'Description': $('#Description').val(),
		'Password': $('#Password').val(),
		'Autologon': $('#Autologon').val(),
		'EnableUAC': $('#EnableUAC').val(),
		'Updates': $('#Updates').val(),
		'OrginazationName': $('#OrginazationName').val(),
		'ControlPanelView': $('#ControlPanelView').val(),
		'ControlPanelIconSize': $('#ControlPanelIconSize').val()
  };
  
  var newXml = template.replace(/<\?(\w+)\?>/g,
    function(match, name) {
      return variables[name];
    });

  
  $('#ResultXml').val(newXml);
  $('#DownloadLink')
    .attr('href', 'data:text/xml;base64,' + btoa(newXml))
    .attr('download', 'autounattend.xml');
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