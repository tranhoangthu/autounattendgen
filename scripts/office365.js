// Office 365 (Microsoft 365 Apps) Configuration Generator
// Modified from office2016.js  
// Modify & Prompt with Trần Hoàng Thứ | Code on Antigravity

$(function () {
    $('#Location, #Comments, #DisplayLevel, #CompletionNotice, #SuppressModal, #AcceptEula, #Username, #UserInitials, #CompanyName, #Autoactivate, #Setup_Reboot, #InstallPath, #ProductKey1, #ProductKey2, #ProductKey3, #ProductKey4, #ProductKey5, #ACCESSFiles, #EXCELFiles, #OneNoteFiles, #OUTLOOKFiles, #PPTFiles, #PubPrimary, #GrooveFiles2, #WORDFiles, #TeamsFiles, #DownloadButton').click(update);
    update();
});

var template = [
    '<!--*************************************************',
    'Microsoft 365 Apps (Office 365) Config Generator',
    'Modify & Prompt with Trần Hoàng Thứ | Code on Antigravity',
    '',
    'Installation Notes',
    'Location: <?Location?>',
    'Notes: <?Comments?>',
    '**************************************************-->',
    '',
    '<Configuration Product="O365ProPlusRetail">',
    '<Display Level="<?DisplayLevel?>" CompletionNotice="<?CompletionNotice?>" SuppressModal="<?SuppressModal?>" AcceptEula="<?AcceptEula?>" />',
    '<USERNAME Value="<?Username?>" />',
    '<USERINITIALS Value="<?UserInitials?>" />',
    '<COMPANYNAME Value="<?CompanyName?>" />',
    '<!-- Note: Office 365 uses subscription activation -->',
    '<Setting Id="AUTO_ACTIVATE" Value="<?Autoactivate?>" />',
    '<Setting Id="SETUP_REBOOT" Value="<?Setup_Reboot?>" />',
    '<INSTALLLOCATION Value="<?InstallPath?>" />',
    '<OptionState Id="ACCESSFiles" State="<?ACCESSFiles?>" Children="force" />',
    '<OptionState Id="EXCELFiles" State="<?EXCELFiles?>" Children="force" />',
    '<OptionState Id="OneNoteFiles" State="<?OneNoteFiles?>" Children="force" />',
    '<OptionState Id="OUTLOOKFiles" State="<?OUTLOOKFiles?>" Children="force" />',
    '<OptionState Id="PPTFiles" State="<?PPTFiles?>" Children="force" />',
    '<OptionState Id="PubPrimary" State="<?PubPrimary?>" Children="force" />',
    '<OptionState Id="GrooveFiles2" State="<?GrooveFiles2?>" Children="force" />',
    '<OptionState Id="TeamsFiles" State="<?TeamsFiles?>" Children="force" />',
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
        'ProductKey1': $('#ProductKey1').val() || '',
        'ProductKey2': $('#ProductKey2').val() || '',
        'ProductKey3': $('#ProductKey3').val() || '',
        'ProductKey4': $('#ProductKey4').val() || '',
        'ProductKey5': $('#ProductKey5').val() || '',
        'ACCESSFiles': $('#ACCESSFiles').val(),
        'EXCELFiles': $('#EXCELFiles').val(),
        'OneNoteFiles': $('#OneNoteFiles').val(),
        'OUTLOOKFiles': $('#OUTLOOKFiles').val(),
        'PPTFiles': $('#PPTFiles').val(),
        'PubPrimary': $('#PubPrimary').val(),
        'GrooveFiles2': $('#GrooveFiles2').val(),
        'TeamsFiles': $('#TeamsFiles').val() || 'Local',
        'WORDFiles': $('#WORDFiles').val()
    };

    var newXml = template.replace(/<\\?(\\w+)\\?>/g, function (match, name) {
        return variables[name];
    });

    $('#ResultXml').val(newXml);
    $('#DownloadLink')
        .attr('href', 'data:text/xml;base64,' + btoa(newXml))
        .attr('download', 'office365_config.xml');
    $('#generated').show();
}

if (!window.btoa) {
    btoa = function (input) {
        var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
        var result = '', chr1, chr2, chr3, enc1, enc2, enc3, enc4, i = 0;
        do {
            chr1 = input.charCodeAt(i++); chr2 = input.charCodeAt(i++); chr3 = input.charCodeAt(i++);
            enc1 = chr1 >> 2; enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
            enc3 = ((chr2 & 15) << 2) | (chr3 >> 6); enc4 = chr3 & 63;
            if (isNaN(chr2)) { enc3 = enc4 = 64; } else if (isNaN(chr3)) { enc4 = 64; }
            result += chars.charAt(enc1) + chars.charAt(enc2) + chars.charAt(enc3) + chars.charAt(enc4);
        } while (i < input.length);
        return result;
    };
}
