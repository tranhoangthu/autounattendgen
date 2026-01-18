// Office 2019 Configuration Generator
// Modified from office2016.js
// Modify & Prompt with Trần Hoàng Thứ | Code on Antigravity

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
    $('#ProductKey1').click(update);
    $('#ProductKey2').click(update);
    $('#ProductKey3').click(update);
    $('#ProductKey4').click(update);
    $('#ProductKey5').click(update);
    $('#ACCESSFiles').click(update);
    $('#EXCELFiles').click(update);
    $('#LyncCoreFiles').click(update);
    $('#OneNoteFiles').click(update);
    $('#OUTLOOKFiles').click(update);
    $('#PPTFiles').click(update);
    $('#PubPrimary').click(update);
    $('#GrooveFiles2').click(update);
    $('#VisioPreviewerFiles').click(update);
    $('#WORDFiles').click(update);
    $('#DownloadButton').click(update);
    update();
});

var template = [
    '<!--*************************************************',
    'Microsoft Office 2019 Config Generator',
    'Modify & Prompt with Trần Hoàng Thứ | Code on Antigravity',
    '',
    'Installation Notes',
    'Location: <?Location?>',
    'Notes: <?Comments?>',
    '**************************************************-->',
    '',
    '<Configuration Product="ProPlus2019Retail">',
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
    '<OptionState Id="LyncCoreFiles" State="<?LyncCoreFiles?>" Children="force" />',
    '<OptionState Id="OneNoteFiles" State="<?OneNoteFiles?>" Children="force" />',
    '<OptionState Id="OUTLOOKFiles" State="<?OUTLOOKFiles?>" Children="force" />',
    '<OptionState Id="PPTFiles" State="<?PPTFiles?>" Children="force" />',
    '<OptionState Id="PubPrimary" State="<?PubPrimary?>" Children="force" />',
    '<OptionState Id="GrooveFiles2" State="<?GrooveFiles2?>" Children="force" />',
    '<OptionState Id="VisioPreviewerFiles" State="<?VisioPreviewerFiles?>" Children="force" />',
    '<OptionState Id="WORDFiles" State="<?WORDFiles?>" Children="force" />',
    '<OptionState Id="SHAREDFiles" State="Local" Children="force" />',
    '<OptionState Id="TOOLSFiles" State="Local" Children="force" />',
    '</Configuration>',
].join('\\r\\n');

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
        'ProductKey1': $('#ProductKey1').val(),
        'ProductKey2': $('#ProductKey2').val(),
        'ProductKey3': $('#ProductKey3').val(),
        'ProductKey4': $('#ProductKey4').val(),
        'ProductKey5': $('#ProductKey5').val(),
        'ACCESSFiles': $('#ACCESSFiles').val(),
        'EXCELFiles': $('#EXCELFiles').val(),
        'LyncCoreFiles': $('#LyncCoreFiles').val(),
        'OneNoteFiles': $('#OneNoteFiles').val(),
        'OUTLOOKFiles': $('#OUTLOOKFiles').val(),
        'PPTFiles': $('#PPTFiles').val(),
        'PubPrimary': $('#PubPrimary').val(),
        'GrooveFiles2': $('#GrooveFiles2').val(),
        'VisioPreviewerFiles': $('#VisioPreviewerFiles').val(),
        'WORDFiles': $('#WORDFiles').val()
    };

    var newXml = template.replace(/<\\?(\\w+)\\?>/g,
        function (match, name) {
            return variables[name];
        });

    $('#ResultXml').val(newXml);
    $('#DownloadLink')
        .attr('href', 'data:text/xml;base64,' + btoa(newXml))
        .attr('download', 'office2019_config.xml');
    $('#generated').show();
}

if (!window.btoa) {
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
