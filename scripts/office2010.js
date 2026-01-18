$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#DisplayLevel').click(update);
  $('#CompletionNotice').click(update);
  $('#SuppressModal').click(update);
  $('#AcceptEula').click(update);
  $('#Username').click(update);
  $('#UserInitials').click(update);
  $('#CompanyName').click(update);
  $('#Autoactivate').click(update);
  $('#Setup_Reboot').click(update);
  $('#InstallPath').click(update);
  $('#ACCESSFiles').click(update);
  $('#EXCELFiles').click(update);
  $('#GrooveFiles').click(update);
  $('#OneNoteFiles').click(update);
  $('#OUTLOOKFiles').click(update);
  $('#PPTFiles').click(update);
  $('#PubPrimary').click(update);
  $('#WORDFiles').click(update);
  $('#XDOCSFiles').click(update);
  $('#PROJECTFiles').click(update);
  $('#WAC_SPD').click(update);
  $('#VISIOFiles').click(update);
  $('#ProductKey1').click(update);
  $('#ProductKey2').click(update);
  $('#ProductKey3').click(update);
  $('#ProductKey4').click(update);
  $('#ProductKey5').click(update);
  $('#DownloadButton').click(update);
  update();
});


var template = [
'<!--*************************************************',
'Modify & Prompt with Tr?n Hoàng Th? | Code on Antigravity',
';http://www.windowsafg.com',
'',
'Installation Notes',
'Location: <?Location?>',
'Notes: <?Comments?>',
'**************************************************-->',
'',
'<Configuration>',
'<Display Level="<?DisplayLevel?>" CompletionNotice="<?CompletionNotice?>" SuppressModal="<?SuppressModal?>" AcceptEula="<?AcceptEula?>" />',
'<USERNAME Value="<?Username?>" />',
'<USERINITIALS Value="<?UserInitials?>" />',
'<COMPANYNAME Value="<?CompanyName?>" />',
'<PIDKEY Value="<?ProductKey1?><?ProductKey2?><?ProductKey3?><?ProductKey4?><?ProductKey5?>" />',
'<Setting Id="AUTO_ACTIVATE" Value="<?Autoactivate?>" />',
'<Setting Id="SETUP_REBOOT" Value="<?Setup_Reboot?>" />',
'<INSTALLLOCATION Value="<?InstallPath?>" />',
'<OptionState Id="ACCESSFiles" State="<?ACCESSFiles?>" Children="force" />',
'<OptionState Id="EXCELFiles" State="<?EXCELFiles?>" Children="force" />',
'<OptionState Id="GrooveFiles" State="<?GrooveFiles?>" Children="force" />',
'<OptionState Id="OneNoteFiles" State="<?OneNoteFiles?>" Children="force" />',
'<OptionState Id="OUTLOOKFiles" State="<?OUTLOOKFiles?>" Children="force" />',
'<OptionState Id="PPTFiles" State="<?PPTFiles?>" Children="force" />',
'<OptionState Id="PubPrimary" State="<?PubPrimary?>" Children="force" />',
'<OptionState Id="WORDFiles" State="<?WORDFiles?>" Children="force" />',
'<OptionState Id="XDOCSFiles" State="<?XDOCSFiles?>" Children="force" />',
'<OptionState Id="PROJECTFiles" State="<?PROJECTFiles?>" Children="force" />',
'<OptionState Id="WAC_SPD" State="<?WAC_SPD?>" Children="force" />',
'<OptionState Id="VISIOFiles" State="<?VISIOFiles?>" Children="force" />',
'<OptionState Id="SHAREDFiles" State="Local" Children="force" />',
'<OptionState Id="TOOLSFiles" State="Local" Children="force" />',
'</Configuration>',

].join('\r\n');

function update() {
  var variables = {
	  	'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
		'DisplayLevel': $('#DisplayLevel').val(),
		'CompletionNotice': $('#CompletionNotice').val(),
		'SuppressModal': $('#SuppressModal').val(),
		'AcceptEula': $('#AcceptEula').val(),
		'Username': $('#Username').val(),
		'UserInitials': $('#UserInitials').val(),
		'CompanyName': $('#CompanyName').val(),
		'Autoactivate': $('#Autoactivate').val(),
		'Setup_Reboot': $('#Setup_Reboot').val(),
		'InstallPath': $('#InstallPath').val(),
		'ACCESSFiles': $('#ACCESSFiles').val(),
		'EXCELFiles': $('#EXCELFiles').val(),
		'GrooveFiles': $('#GrooveFiles').val(),
		'OneNoteFiles': $('#OneNoteFiles').val(),
		'OUTLOOKFiles': $('#OUTLOOKFiles').val(),
		'PPTFiles': $('#PPTFiles').val(),
		'PubPrimary': $('#PubPrimary').val(),
		'WORDFiles': $('#WORDFiles').val(),
		'XDOCSFiles': $('#XDOCSFiles').val(),
		'PROJECTFiles': $('#PROJECTFiles').val(),
		'WAC_SPD': $('#WAC_SPD').val(),
		'VISIOFiles': $('#VISIOFiles').val(),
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
    .attr('href', 'data:text/xml;base64,' + btoa(newXml))
    .attr('download', 'config.xml');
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