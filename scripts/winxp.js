$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#DownloadButton').click(update);
  $('#AutoPartition').click(update);
  $('#MsDosInitiated').click(update);
  $('#UnattendedInstall').click(update);
  $('#AutomaticUpdates').click(update);
  $('#UnattendMode').click(update);
  $('#OemSkipEula').click(update);
  $('#OemPreinstall').click(update);
  $('#TargetPath').click(update);
  $('#AutoActivate').click(update);
  $('#FileSystem').click(update);
  $('#WaitForReboot').click(update);
  $('#NoWaitAfterTextMode').click(update);
  $('#NoWaitAfterGUIMode').click(update);
  $('#Repartition').click(update);
  $('#UnattendSwitch').click(update);
  $('#Language').click(update);
  $('#LanguageGroup').click(update);
  $('#OEMSkipRegional').click(update);
  $('#TimeZone').click(update);
  $('#AdminPassword').click(update);
  $('#OemSkipWelcome').click(update);
  $('#AutoLogon').click(update);
  $('#InstallDefaultComponents').click(update);
  $('#FullName').click(update);
  $('#ComputerName').click(update);
  $('#OrgName').click(update);
  $('#ProductKey1').click(update);
  $('#ProductKey2').click(update);
  $('#ProductKey3').click(update);
  $('#ProductKey4').click(update);
  $('#ProductKey5').click(update);
  update();
});


var template = [
';*************************************************',
';Windows XP Answer File Generator',
';Modify & Prompt with Tr?n Hoàng Th? | Code on Antigravity',
';http://www.windowsafg.com',
';',
';Installation Notes',
';Location: <?Location?>',
';Notes: <?Comments?>',
';**************************************************-->',
'',
'[Data]',
'Autopartition=<?AutoPartition?>',
'MsDosInitiated=<?MsDosInitiated?>',
'UnattendedInstall=<?UnattendedInstall?>',
'AutomaticUpdates=<?AutomaticUpdates?>',
'',
'[Unattended]',
'UnattendMode=<?UnattendMode?>',
'OemPreinstall=<?OemPreinstall?>',
'OemSkipEula=<?OemSkipEula?>',
'FileSystem=<?FileSystem?>',
'WaitForReboot=<?WaitForReboot?>',
'NoWaitAfterTextMode=<?NoWaitAfterTextMode?>',
'NoWaitAfterGUIMode=<?NoWaitAfterGUIMode?>',
'DriverSigningPolicy=Ignore',
'NonDriverSigningPolicy=Ignore',
'Repartition=<?Repartition?>',
'UnattendSwitch=<?UnattendSwitch?>',
'',
'[GuiUnattended]',
'AdminPassword=<?AdminPassword?>',
'TimeZone=<?TimeZone?>',
'OEMSkipRegional=<?OEMSkipRegional?>',
'OemSkipWelcome=<?OemSkipWelcome?>',
'',
'[UserData]',
'ProductKey=<?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?>',
'ComputerName=<?ComputerName?>',
'FullName=<?FullName?>',
'OrgName=<?OrgName?>',
'',
'[RegionalSettings]',
'LanguageGroup=<?LanguageGroup?>',
'Language=<?Language?>',
'',
'[Networking]',
'InstallDefaultComponents=<?InstallDefaultComponents?>',
].join('\r\n');

function update() {
  var variables = {

		'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
		'AutoPartition': $('#AutoPartition').val(),
		'MsDosInitiated': $('#MsDosInitiated').val(),
		'UnattendedInstall': $('#UnattendedInstall').val(),
		'AutomaticUpdates': $('#AutomaticUpdates').val(),
		'UnattendMode': $('#UnattendMode').val(),
		'OemSkipEula': $('#OemSkipEula').val(),
		'OemPreinstall': $('#OemPreinstall').val(),
		'TargetPath': $('#TargetPath').val(),
		'AutoActivate': $('#AutoActivate').val(),
		'FileSystem': $('#FileSystem').val(),
		'WaitForReboot': $('#WaitForReboot').val(),
		'NoWaitAfterTextMode': $('#NoWaitAfterTextMode').val(),
		'NoWaitAfterGUIMode': $('#NoWaitAfterGUIMode').val(),
		'Repartition': $('#Repartition').val(),
		'UnattendSwitch': $('#UnattendSwitch').val(),
		'Language': $('#Language').val(),
		'LanguageGroup': $('#LanguageGroup').val(),
		'OEMSkipRegional': $('#OEMSkipRegional').val(),
		'TimeZone': $('#TimeZone').val(),
		'AdminPassword': $('#AdminPassword').val(),
		'OemSkipWelcome': $('#OemSkipWelcome').val(),
		'AutoLogon': $('#AutoLogon').val(),
		'InstallDefaultComponents': $('#InstallDefaultComponents').val(),
		'FullName': $('#FullName').val(),
		'ComputerName': $('#ComputerName').val(),
		'OrgName': $('#OrgName').val(),
		'ProductKey1': $('#ProductKey1').val(),
		'ProductKey2': $('#ProductKey2').val(),
		'ProductKey3': $('#ProductKey3').val(),
		'ProductKey4': $('#ProductKey4').val(),
		'ProductKey5': $('#ProductKey5').val()

  };
  
  var newXml = template.replace(/<\?(\w+)\?>/g,
    function(match, name) {
      return variables[name];
    });

  
  $('#ResultXml').val(newXml);
  $('#DownloadLink')
    .attr('href', 'data:text/txt;base64,' + btoa(newXml))
    .attr('download', 'winnt.sif');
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