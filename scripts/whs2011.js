$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#InstallDisk').click(update);
  $('#CheckReqs').click(update);
  $('#ConfigDisk').click(update);
  $('#PartitionSize').click(update);
  $('#ProductKey1').click(update);
  $('#ProductKey2').click(update);
  $('#ProductKey3').click(update);
  $('#ProductKey4').click(update);
  $('#ProductKey5').click(update);
  $('#AcceptEULA').click(update);
  $('#ServerName').click(update);
  $('#Country').click(update);
  $('#Updates').click(update);
  $('#Password').click(update);
  $('#Hint').click(update);
  $('#DownloadButton').click(update);
  update();
});

var template = [
';*************************************************',
';WHS Answer File Generator',
';Modify & Prompt with Tr?n Hoàng Th? | Code on Antigravity',
';http://www.windowsafg.com',
';',
';Installation Notes',
';Location: <?Location?>',
';Notes: <?Comments?>',
';*************************************************',
'',
'[WinPE]',
'InstallDisk=<?InstallDisk?>',
'CheckReqs=<?CheckReqs?>',
'ConfigDisk=<?ConfigDisk?>',
'WindowsPartitionSize=<?PartitionSize?>',
'PID=<?ProductKey1?>-<?ProductKey2?>-<?ProductKey3?>-<?ProductKey4?>-<?ProductKey5?>',
'',
'[InitialConfiguration]',
'AcceptEULA=<?AcceptEULA?>',
'AcceptOEMEULA=<?AcceptEULA?>',
'ServerName=<?ServerName?>',
'Country=<?Country?>',
'Settings=<?Updates?>',
'PlainTextPassword=<?Password?>',
'PasswordHint=<?Hint?>',
].join('\r\n');

function update() {
  var variables = {
	  	'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
	    'InstallDisk': $('#InstallDisk').val(),
	    'CheckReqs': $('#CheckReqs').val(),
	    'ConfigDisk': $('#ConfigDisk').val(),
	    'PartitionSize': $('#PartitionSize').val(),
        'ProductKey1': $('#ProductKey1').val(),
        'ProductKey2': $('#ProductKey2').val(),
        'ProductKey3': $('#ProductKey3').val(),
        'ProductKey4': $('#ProductKey4').val(),
        'ProductKey5': $('#ProductKey5').val(),
        'AcceptEULA': $('#AcceptEULA').val(),
        'ServerName': $('#ServerName').val(),
        'Country': $('#Country').val(),
        'Updates': $('#Updates').val(),
        'Password': $('#Password').val(),
        'Hint': $('#Hint').val()

  };
  
  var newXml = template.replace(/<\?(\w+)\?>/g,
    function(match, name) {
      return variables[name];
    });

  $('#ResultXml').val(newXml);
  $('#DownloadLink')
    .attr('href', 'data:text/ini;base64,' + btoa(newXml))
    .attr('download', 'cfg.ini');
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