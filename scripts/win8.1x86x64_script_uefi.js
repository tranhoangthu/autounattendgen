$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#ProductKey1').click(update);
  $('#ProductKey2').click(update);
  $('#ProductKey3').click(update);
  $('#ProductKey4').click(update);
  $('#ProductKey5').click(update);
  $('#EnableFirewall').click(update);
  $('#SkipProductKey').click(update);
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
  $('#HideWireless').click(update);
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
  $('#CEIPEnabled').click(update);
  $('#BGC').click(update);
  $('#PasswordExpires').click(update);
  $('#DownloadButton').click(update);
  update();
});


var template = [
'<!--*************************************************',
'Windows 8.1 Answer File Generator',
'Modify & Prompt with Tr?n Hoàng Th? | Code on Antigravity',
';http://www.windowsafg.com',
'',
'Installation Notes',
'Location: <?Location?>',
'Notes: <?Comments?>',
'**************************************************-->',
'',
'<?xml version="1.0" encoding="utf-8"?>',
'<unattend xmlns="urn:schemas-microsoft-com:unattend">',
//Language Setup
'<settings pass="windowsPE">',
'<component name="Microsoft-Windows-International-Core-WinPE" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SetupUILanguage>',
'<UILanguage><?SetupUILanguage?></UILanguage>',
'</SetupUILanguage>',
'<InputLocale><?InputLocale?></InputLocale>',
'<SystemLocale><?SetupUILanguage?></SystemLocale>',
'<UILanguage><?SetupUILanguage?></UILanguage>',
'<UILanguageFallback><?SetupUILanguage?></UILanguageFallback>',
'<UserLocale><?UILanguage?></UserLocale>',
'</component>',
//Disk Configuration
'<component name="Microsoft-Windows-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<DiskConfiguration>',
'<Disk wcm:action="add">',
'<DiskID>0</DiskID>',
'<WillWipeDisk><?WipeDisk?></WillWipeDisk>',
'<CreatePartitions>',
'<!-- Windows RE Tools partition -->',
'<CreatePartition wcm:action="add">',
'<Order>1</Order>',
'<Type>Primary</Type>',
'<Size>300</Size>',
'</CreatePartition>',
'<!-- System partition (ESP) -->',
'<CreatePartition wcm:action="add">',
'<Order>2</Order>',
'<Type>EFI</Type>',
'<Size>100</Size>',
'</CreatePartition>',
'<!-- Microsoft reserved partition (MSR) -->',
'<CreatePartition wcm:action="add">',
'<Order>3</Order>',
'<Type>MSR</Type>',
'<Size>128</Size>',
'</CreatePartition>',
'<!-- Windows partition -->',
'<CreatePartition wcm:action="add">',
'<Order>4</Order>',
'<Type>Primary</Type>',
'<Extend>true</Extend>',
'</CreatePartition>',
'</CreatePartitions>',
'<ModifyPartitions>',
'<!-- Windows RE Tools partition -->',
'<ModifyPartition wcm:action="add">',
'<Order>1</Order>',
'<PartitionID>1</PartitionID>',
'<Label>WINRE</Label>',
'<Format>NTFS</Format>',
'</ModifyPartition>',
'<!-- System partition (ESP) -->',
'<ModifyPartition wcm:action="add">',
'<Order>2</Order>',
'<PartitionID>2</PartitionID>',
'<Label>System</Label>',
'<Format>FAT32</Format>',
'</ModifyPartition>',
'<!-- MSR partition does not need to be modified -->',
'<ModifyPartition wcm:action="add">',
'<Order>3</Order>',
'<PartitionID>3</PartitionID>',
'</ModifyPartition>',
'<!-- Windows partition -->',
'<ModifyPartition wcm:action="add">',
'<Order><?PartitionOrder?></Order>',
'<PartitionID><?PartitionOrder?></PartitionID>',
'<Label><?Label?></Label>',
'<Letter><?DriveLetter?></Letter>',
'<Format><?Format?></Format>',
'</ModifyPartition>',
'</ModifyPartitions>',
'</Disk>',
'</DiskConfiguration>',
'<ImageInstall>',
'<OSImage>',
'<InstallTo>',
'<DiskID><?InstallDisk?></DiskID>',
'<PartitionID><?PartitionOrder?></PartitionID>',
'</InstallTo>',
'<InstallToAvailablePartition>false</InstallToAvailablePartition>',
'</OSImage>',
'</ImageInstall>',
'<UserData>',
'<ProductKey>',
'<!-- Do not uncomment the Key element if you are using trial ISOs -->',
'<!-- You must uncomment the Key element (and optionally insert your own key) if you are using retail or volume license ISOs -->',
'<Key></Key>',
'<WillShowUI>Never</WillShowUI>',
'</ProductKey>',
'<AcceptEula><?AcceptEULA?></AcceptEula>',
'<FullName><?FullName?></FullName>',
'<Organization><?OrginazationName?></Organization>',
'</UserData>',
'<EnableFirewall><?EnableFirewall?></EnableFirewall>',
'</component>',
'</settings>',
//UAC
'<settings pass="offlineServicing">',
'<component name="Microsoft-Windows-LUA-Settings" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<EnableLUA><?EnableUAC?></EnableLUA>',
'</component>',
'</settings>',
//Skip rearm
'<settings pass="generalize">',
'<component name="Microsoft-Windows-Security-SPP" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SkipRearm>1</SkipRearm>',
'</component>',
'</settings>',
//Specialize pass
'<settings pass="specialize">',
'<component name="Microsoft-Windows-International-Core" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<InputLocale><?InputLocale?></InputLocale>',
'<SystemLocale><?UILanguage?></SystemLocale>',
'<UILanguage><?UILanguage?></UILanguage>',
'<UILanguageFallback><?UILanguage?></UILanguageFallback>',
'<UserLocale><?UILanguage?></UserLocale>',
'</component>',
//Skip auto activation
'<component name="Microsoft-Windows-Security-SPP-UX" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<SkipAutoActivation><?SkipAutoActivation?></SkipAutoActivation>',
'</component>',
//CEIP
'<component name="Microsoft-Windows-SQMApi" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<CEIPEnabled><?CEIPEnabled?></CEIPEnabled>',
'</component>',
//Computer name
'<component name="Microsoft-Windows-Shell-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<ComputerName><?ComputerName?></ComputerName>',
'<ProductKey><?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?></ProductKey>',
'</component>',
'</settings>',
//OOBE
'<settings pass="oobeSystem">',
'<component name="Microsoft-Windows-Shell-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
//Auto logon
'<AutoLogon>',
'<Password>',
//Password
'<Value><?Password?></Value>',
'<PlainText>true</PlainText>',
'</Password>',
'<Enabled><?Autologon?></Enabled>',
'<Username><?FullName?></Username>',
'</AutoLogon>',
//OOBE settings
'<OOBE>',
//Hide EULA page
'<HideEULAPage><?HideEULA?></HideEULAPage>',
//Hide OEM registration
'<HideOEMRegistrationScreen>true</HideOEMRegistrationScreen>',
//Hide Online account
'<HideOnlineAccountScreens>true</HideOnlineAccountScreens>',
//Hide wireless setup
'<HideWirelessSetupInOOBE><?HideWireless?></HideWirelessSetupInOOBE>',
//Network location
'<NetworkLocation><?NetworkLocation?></NetworkLocation>',
//System updates
'<ProtectYourPC><?ProtectComputer?></ProtectYourPC>',
//Skip User OOBE
'<SkipUserOOBE><?UserOOBE?></SkipUserOOBE>',
//Skip Machine OOBE
'<SkipMachineOOBE><?MachineOOBE?></SkipMachineOOBE>',
'</OOBE>',
//User accounts
'<UserAccounts>',
'<LocalAccounts>',
'<LocalAccount wcm:action="add">',
//Password
'<Password>',
'<Value><?Password?></Value>',
'<PlainText>true</PlainText>',
'</Password>',
//Description
'<Description><?Description?></Description>',
//Display Name
'<DisplayName><?FullName?></DisplayName>',
//Group
'<Group><?Group?></Group>',
//Name
'<Name><?FullName?></Name>',
'</LocalAccount>',
'</LocalAccounts>',
'</UserAccounts>',
//Registered Organization
'<RegisteredOrganization><?OrginazationName?></RegisteredOrganization>',
//Registered Owner
'<RegisteredOwner><?FullName?></RegisteredOwner>',
//'<ShowWindowsLive>false</ShowWindowsLive>',
//Disable automatic daylight savings mode
'<DisableAutoDaylightTimeSet><?DaylightSettings?><\/DisableAutoDaylightTimeSet>',
'<FirstLogonCommands>',
'<SynchronousCommand wcm:action="add">',
'<RequiresUserInput>false<\/RequiresUserInput>',
'<Order>1<\/Order>',
'<Description>Disable Auto Updates<\/Description>',
'<CommandLine>reg add "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update" /v AUOptions /t REG_DWORD /d <?Updates?> /f<\/CommandLine>',
'<\/SynchronousCommand>',
'<SynchronousCommand wcm:action="add">',
'<Description>Control Panel View</Description>',
'<Order>2</Order>',
'<CommandLine>reg add "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ControlPanel" /v StartupPage /t REG_DWORD /d <?ControlPanelView?> /f</CommandLine>',
'<RequiresUserInput>true</RequiresUserInput>',
'</SynchronousCommand>',
'<SynchronousCommand wcm:action="add">',
'<Order>3</Order>',
'<Description>Control Panel Icon Size</Description>',
'<RequiresUserInput>false</RequiresUserInput>',
'<CommandLine>reg add "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ControlPanel" /v AllItemsIconView /t REG_DWORD /d <?ControlPanelIconSize?> /f</CommandLine>',
'</SynchronousCommand>',
'<SynchronousCommand wcm:action="add">',
'<Order>4</Order>',
'<RequiresUserInput>false</RequiresUserInput>',
'<CommandLine>cmd /C wmic useraccount where name="<?FullName?>" set PasswordExpires=<?PasswordExpires?></CommandLine>',
'<Description>Password Never Expires</Description>',
'</SynchronousCommand>',
'<\/FirstLogonCommands>',
//Timezone settings
'<TimeZone><?TimeZone?><\/TimeZone>',
//Background colour
'<VisualEffects>',
'<SystemDefaultBackgroundColor><?BGC?></SystemDefaultBackgroundColor>',
'</VisualEffects>',
'</component>',
'<component name="Microsoft-Windows-ehome-reg-inf" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="NonSxS" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
'<RestartEnabled>true</RestartEnabled>',
'</component>',
'</settings>',
'</unattend>',
].join('\r\n');

function update() {
  var variables = {

		'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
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
		'ControlPanelIconSize': $('#ControlPanelIconSize').val(),
		'CEIPEnabled': $('#CEIPEnabled').val(),
		'PasswordExpires': $('#PasswordExpires').val(),
		'BGC': $('#BGC').val()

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