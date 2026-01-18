$(function () {
  $('#Location').click(update);
  $('#Comments').click(update);
  $('#Selectpowerplan').click(update);
  $('#RequireapasswordonwakeupAC').click(update);
  $('#RequireapasswordonwakeupDC').click(update);
  $('#TurnoffharddiskAC').click(update);
  $('#TurnoffharddiskDC').click(update);
  $('#SlideshowAC').click(update);
  $('#SlideshowDC').click(update);
  $('#PowerSavingModeAC').click(update);
  $('#PowerSavingModeDC').click(update);
  $('SleepafterAC').click(update);
  $('SleepafterDC').click(update);
  $('#hybridsleepAC').click(update);
  $('#hybridsleepDC').click(update);
  $('#HibernateafterAC').click(update);
  $('#HibernateafterDC').click(update);
  $('#AllowwaketimersAC').click(update);
  $('#AllowwaketimersDC').click(update);
  $('#USBselectivesuspendsettingAC').click(update);
  $('#USBselectivesuspendsettingDC').click(update);
  $('#LidcloseactionAC').click(update);
  $('#LidcloseactionDC').click(update);
  $('#PowerbuttonactionAC').click(update);
  $('#PowerbuttonactionDC').click(update);
  $('#SleepbuttonactionAC').click(update);
  $('#SleepbuttonactionDC').click(update);
  $('#StartmenupowerbuttonAC').click(update);
  $('#StartmenupowerbuttonDC').click(update);
  $('#LinkStatePowerAC').click(update);
  $('#LinkStatePowerDC').click(update);
  $('#MinimumprocessorstateAC').click(update);
  $('#MinimumprocessorstateDC').click(update);
  $('#MaximumprocessorstateAC').click(update);
  $('#MaximumprocessorstateDC').click(update);
  $('#SystemcoolingpolicyAC').click(update);
  $('#SystemcoolingpolicyDC').click(update);
  $('#DimdisplayafterAC').click(update);
  $('#DimdisplayafterDC').click(update);
  $('#TurnoffdisplayafterAC').click(update);
  $('#TurnoffdisplayafterDC').click(update);
  $('#DisplaybrightnessAC').click(update);
  $('#DisplaybrightnessDC').click(update);
  $('#DimmeddisplaybrightnessAC').click(update);
  $('#DimmeddisplaybrightnessDC').click(update);
  $('#WhenplayingvideoAC').click(update);
  $('#WhenplayingvideoDC').click(update);
  $('#CriticalbatteryactionAC').click(update);
  $('#CriticalbatteryactionDC').click(update);
  $('#CriticalbatterylevelAC').click(update);
  $('#CriticalbatterylevelDC').click(update);
  $('#LowbatterylevelAC').click(update);
  $('#LowbatterylevelDC').click(update);
  $('#LowbatteryactionAC').click(update);
  $('#LowbatteryactionDC').click(update);
  $('#LowbatterynotificationAC').click(update);
  $('#LowbatterynotificationDC').click(update);
  $('#ReservebatterylevelAC').click(update);
  $('#ReservebatterylevelDC').click(update);
  $('#JavaScriptTimerFrequencyAC').click(update);
  $('#JavaScriptTimerFrequencyDC').click(update);
  $('#WhensharingmediaAC').click(update);
  $('#WhensharingmediaDC').click(update);
  $('#DisableHibernate').click(update);
  $('#AdaptiveBrightnessAC').click(update);
  $('#AdaptiveBrightnessDC').click(update);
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
'',
'echo Now configuring your Power Plan.',
'powercfg -setactive <?Selectpowerplan?>',
'powercfg -h <?DisableHibernate?>',
'powercfg -setacvalueindex <?Selectpowerplan?> fea3413e-7e05-4911-9a71-700331f1c294 0e796bdb-100d-47d6-a2d5-f7d2daa51f51 <?RequireapasswordonwakeupAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> fea3413e-7e05-4911-9a71-700331f1c294 0e796bdb-100d-47d6-a2d5-f7d2daa51f51 <?RequireapasswordonwakeupDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 0012ee47-9041-4b5d-9b77-535fba8b1442 6738e2c4-e8a5-4a42-b16a-e040e769756e <?TurnoffharddiskAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 0012ee47-9041-4b5d-9b77-535fba8b1442 6738e2c4-e8a5-4a42-b16a-e040e769756e <?TurnoffharddiskDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 02f815b5-a5cf-4c84-bf20-649d1f75d3d8 4c793e7d-a264-42e1-87d3-7a0d2f523ccd <?JavaScriptTimerFrequencyAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 02f815b5-a5cf-4c84-bf20-649d1f75d3d8 4c793e7d-a264-42e1-87d3-7a0d2f523ccd <?JavaScriptTimerFrequencyDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 0d7dbae2-4294-402a-ba8e-26777e8488cd 309dce9b-bef4-4119-9921-a851fb12f0f4 <?SlideshowAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 0d7dbae2-4294-402a-ba8e-26777e8488cd 309dce9b-bef4-4119-9921-a851fb12f0f4 <?SlideshowDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 19cbb8fa-5279-450e-9fac-8a3d5fedd0c1 12bbebe6-58d6-4636-95bb-3217ef867c1a <?PowerSavingModeAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 19cbb8fa-5279-450e-9fac-8a3d5fedd0c1 12bbebe6-58d6-4636-95bb-3217ef867c1a <?PowerSavingModeDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 29f6c1db-86da-48c5-9fdb-f2b67b1f44da <?SleepafterAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 29f6c1db-86da-48c5-9fdb-f2b67b1f44da <?SleepafterDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 94ac6d29-73ce-41a6-809f-6363ba21b47e <?hybridsleepAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 94ac6d29-73ce-41a6-809f-6363ba21b47e <?hybridsleepDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 9d7815a6-7ee4-497e-8888-515a05f02364 <?HibernateafterAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 9d7815a6-7ee4-497e-8888-515a05f02364 <?HibernateafterDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 bd3b718a-0680-4d9d-8ab2-e1d2b4ac806d <?AllowwaketimersAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 238c9fa8-0aad-41ed-83f4-97be242c8f20 bd3b718a-0680-4d9d-8ab2-e1d2b4ac806d <?AllowwaketimersDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 <?USBselectivesuspendsettingAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 <?USBselectivesuspendsettingDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 5ca83367-6e45-459f-a27b-476b1d01c936 <?LidcloseactionAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 5ca83367-6e45-459f-a27b-476b1d01c936 <?LidcloseactionDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 7648efa3-dd9c-4e3e-b566-50f929386280 <?PowerbuttonactionAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 7648efa3-dd9c-4e3e-b566-50f929386280 <?PowerbuttonactionDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 96996bc0-ad50-47ec-923b-6f41874dd9eb <?SleepbuttonactionAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 96996bc0-ad50-47ec-923b-6f41874dd9eb <?SleepbuttonactionDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 a7066653-8d6c-40a8-910e-a1f54b84c7e5 <?StartmenupowerbuttonAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 4f971e89-eebd-4455-a8de-9e59040e7347 a7066653-8d6c-40a8-910e-a1f54b84c7e5 <?StartmenupowerbuttonDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 501a4d13-42af-4429-9fd1-a8218c268e20 ee12f906-d277-404b-b6da-e5fa1a576df5 <?LinkStatePowerAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 501a4d13-42af-4429-9fd1-a8218c268e20 ee12f906-d277-404b-b6da-e5fa1a576df5 <?LinkStatePowerDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 54533251-82be-4824-96c1-47b60b740d00 893dee8e-2bef-41e0-89c6-b55d0929964c <?MinimumprocessorstateAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 54533251-82be-4824-96c1-47b60b740d00 893dee8e-2bef-41e0-89c6-b55d0929964c <?MinimumprocessorstateDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 54533251-82be-4824-96c1-47b60b740d00 bc5038f7-23e0-4960-96da-33abaf5935ec <?MaximumprocessorstateAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 54533251-82be-4824-96c1-47b60b740d00 bc5038f7-23e0-4960-96da-33abaf5935ec <?MaximumprocessorstateDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 54533251-82be-4824-96c1-47b60b740d00 94d3a615-a899-4ac5-ae2b-e4d8f634367f <?SystemcoolingpolicyAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 54533251-82be-4824-96c1-47b60b740d00 94d3a615-a899-4ac5-ae2b-e4d8f634367f <?SystemcoolingpolicyDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 fbd9aa66-9553-4097-ba44-ed6e9d65eab8 <?AdaptiveBrightnessAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 fbd9aa66-9553-4097-ba44-ed6e9d65eab8 <?AdaptiveBrightnessDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 17aaa29b-8b43-4b94-aafe-35f64daaf1ee <?DimdisplayafterAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 17aaa29b-8b43-4b94-aafe-35f64daaf1ee <?DimdisplayafterDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 3c0bc021-c8a8-4e07-a973-6b14cbcb2b7e <?TurnoffdisplayafterAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 3c0bc021-c8a8-4e07-a973-6b14cbcb2b7e <?TurnoffdisplayafterDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 aded5e82-b909-4619-9949-f5d71dac0bcb <?DisplaybrightnessAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 aded5e82-b909-4619-9949-f5d71dac0bcb <?DisplaybrightnessDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 f1fbfde2-a960-4165-9f88-50667911ce96 <?DimmeddisplaybrightnessAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 7516b95f-f776-4464-8c53-06167f40cc99 f1fbfde2-a960-4165-9f88-50667911ce96 <?DimmeddisplaybrightnessDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 9596fb26-9850-41fd-ac3e-f7c3c00afd4b 03680956-93bc-4294-bba6-4e0f09bb717f <?WhensharingmediaAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 9596fb26-9850-41fd-ac3e-f7c3c00afd4b 03680956-93bc-4294-bba6-4e0f09bb717f <?WhensharingmediaDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> 9596fb26-9850-41fd-ac3e-f7c3c00afd4b 34c7b99f-9a6d-4b3c-8dc7-b6693b78cef4 <?WhenplayingvideoAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> 9596fb26-9850-41fd-ac3e-f7c3c00afd4b 34c7b99f-9a6d-4b3c-8dc7-b6693b78cef4 <?WhenplayingvideoDC?>',

'powercfg -setacvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f 637ea02f-bbcb-4015-8e2c-a1c7b9c0b546 <?CriticalbatteryactionAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f 637ea02f-bbcb-4015-8e2c-a1c7b9c0b546 <?CriticalbatteryactionDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f 9a66d8d7-4ff7-4ef9-b5a2-5a326ca2a469 <?CriticalbatterylevelAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f 9a66d8d7-4ff7-4ef9-b5a2-5a326ca2a469 <?CriticalbatterylevelDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f 8183ba9a-e910-48da-8769-14ae6dc1170a <?LowbatterylevelAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f 8183ba9a-e910-48da-8769-14ae6dc1170a <?LowbatterylevelDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f bcded951-187b-4d05-bccc-f7e51960c258 <?LowbatterynotificationAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f bcded951-187b-4d05-bccc-f7e51960c258 <?LowbatterynotificationDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f d8742dcb-3e6a-4b3c-b3fe-374623cdcf06 <?LowbatteryactionAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f d8742dcb-3e6a-4b3c-b3fe-374623cdcf06 <?LowbatteryactionDC?>',
'powercfg -setacvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f f3c5027d-cd16-4930-aa6b-90db844a8f00 <?ReservebatterylevelAC?>',
'powercfg -setdcvalueindex <?Selectpowerplan?> e73a048d-bf27-4f12-9731-8b2076e8891f f3c5027d-cd16-4930-aa6b-90db844a8f00 <?ReservebatterylevelDC?>',
'echo Your Power Plan has been configured.',
'pause',
'exit',

].join('\r\n');

function update() {
  var variables = {

		'Location': $('#Location').val(),
		'Comments': $('#Comments').val(),
		'Selectpowerplan': $('#Selectpowerplan').val(),
		'RequireapasswordonwakeupAC': $('#RequireapasswordonwakeupAC').val(),
		'RequireapasswordonwakeupDC': $('#RequireapasswordonwakeupDC').val(),
		'TurnoffharddiskAC': $('#TurnoffharddiskAC').val(),
		'TurnoffharddiskDC': $('#TurnoffharddiskDC').val(),
		'SlideshowAC': $('#SlideshowAC').val(),
		'SlideshowDC': $('#SlideshowDC').val(),
		'PowerSavingModeAC': $('#PowerSavingModeAC').val(),
		'PowerSavingModeDC': $('#PowerSavingModeDC').val(),
		'SleepafterAC': $('#SleepafterAC').val(),
		'SleepafterDC': $('#SleepafterDC').val(),
		'hybridsleepAC': $('#hybridsleepAC').val(),
		'hybridsleepDC': $('#hybridsleepDC').val(),
		'HibernateafterAC': $('#HibernateafterAC').val(),
		'HibernateafterDC': $('#HibernateafterDC').val(),
		'AllowwaketimersAC': $('#AllowwaketimersAC').val(),
		'AllowwaketimersDC': $('#AllowwaketimersDC').val(),
		'USBselectivesuspendsettingAC': $('#USBselectivesuspendsettingAC').val(),
		'USBselectivesuspendsettingDC': $('#USBselectivesuspendsettingDC').val(),
		'LidcloseactionAC': $('#LidcloseactionAC').val(),
		'LidcloseactionDC': $('#LidcloseactionDC').val(),
		'PowerbuttonactionAC': $('#PowerbuttonactionAC').val(),
		'PowerbuttonactionDC': $('#PowerbuttonactionDC').val(),
		'SleepbuttonactionAC': $('#SleepbuttonactionAC').val(),
		'SleepbuttonactionDC': $('#SleepbuttonactionDC').val(),
		'StartmenupowerbuttonAC': $('#StartmenupowerbuttonAC').val(),
		'StartmenupowerbuttonDC': $('#StartmenupowerbuttonDC').val(),
		'LinkStatePowerAC': $('#LinkStatePowerAC').val(),
		'LinkStatePowerDC': $('#LinkStatePowerDC').val(),
		'MinimumprocessorstateAC': $('#MinimumprocessorstateAC').val(),
		'MinimumprocessorstateDC': $('#MinimumprocessorstateDC').val(),
		'MaximumprocessorstateAC': $('#MaximumprocessorstateAC').val(),
		'MaximumprocessorstateDC': $('#MaximumprocessorstateDC').val(),
		'SystemcoolingpolicyAC': $('#SystemcoolingpolicyAC').val(),
		'SystemcoolingpolicyDC': $('#SystemcoolingpolicyDC').val(),
		'DimdisplayafterAC': $('#DimdisplayafterAC').val(),
		'DimdisplayafterDC': $('#DimdisplayafterDC').val(),
		'TurnoffdisplayafterAC': $('#TurnoffdisplayafterAC').val(),
		'TurnoffdisplayafterDC': $('#TurnoffdisplayafterDC').val(),
		'DisplaybrightnessAC': $('#DisplaybrightnessAC').val(),
		'DisplaybrightnessDC': $('#DisplaybrightnessDC').val(),
		'DimmeddisplaybrightnessAC': $('#DimmeddisplaybrightnessAC').val(),
		'DimmeddisplaybrightnessDC': $('#DimmeddisplaybrightnessDC').val(),
		'WhenplayingvideoAC': $('#WhenplayingvideoAC').val(),
		'WhenplayingvideoDC': $('#WhenplayingvideoDC').val(),
		'CriticalbatteryactionAC': $('#CriticalbatteryactionAC').val(),
		'CriticalbatteryactionDC': $('#CriticalbatteryactionDC').val(),
		'CriticalbatterylevelAC': $('#CriticalbatterylevelAC').val(),
		'CriticalbatterylevelDC': $('#CriticalbatterylevelDC').val(),
		'LowbatterylevelAC': $('#LowbatterylevelAC').val(),
		'LowbatterylevelDC': $('#LowbatterylevelDC').val(),
		'LowbatteryactionAC': $('#LowbatteryactionAC').val(),
		'LowbatteryactionDC': $('#LowbatteryactionDC').val(),
		'LowbatterynotificationAC': $('#LowbatterynotificationAC').val(),
		'LowbatterynotificationDC': $('#LowbatterynotificationDC').val(),
		'ReservebatterylevelAC': $('#ReservebatterylevelAC').val(),
		'ReservebatterylevelDC': $('#ReservebatterylevelDC').val(),
		'JavaScriptTimerFrequencyAC': $('#JavaScriptTimerFrequencyAC').val(),
		'JavaScriptTimerFrequencyDC': $('#JavaScriptTimerFrequencyDC').val(),
		'WhensharingmediaAC': $('#WhensharingmediaAC').val(),
		'WhensharingmediaDC': $('#WhensharingmediaDC').val(),
		'DisableHibernate': $('#DisableHibernate').val(),
		'AdaptiveBrightnessAC': $('#AdaptiveBrightnessAC').val(),
		'AdaptiveBrightnessDC': $('#AdaptiveBrightnessDC').val(),
  };
  
  var newXml = template.replace(/<\?(\w+)\?>/g,
    function(match, name) {
      return variables[name];
    });

  
  $('#ResultXml').val(newXml);
  $('#DownloadLink')
    .attr('href', 'data:text/bat;base64,' + btoa(newXml))
    .attr('download', 'power.bat');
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

