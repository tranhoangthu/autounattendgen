
// Full Data Lists for Windows & Office Generators
// Modify & Prompt with Trần Hoàng Thứ | Code on Antigravity

const FULL_TIMEZONES = [
    { name: "(UTC-12:00) International Date Line West", value: "Dateline Standard Time" },
    { name: "(UTC-11:00) Coordinated Universal Time-11", value: "UTC-11" },
    { name: "(UTC-10:00) Hawaii", value: "Hawaiian Standard Time" },
    { name: "(UTC-09:00) Alaska", value: "Alaskan Standard Time" },
    { name: "(UTC-08:00) Pacific Time (US & Canada)", value: "Pacific Standard Time" },
    { name: "(UTC-07:00) Mountain Time (US & Canada)", value: "Mountain Standard Time" },
    { name: "(UTC-06:00) Central Time (US & Canada)", value: "Central Standard Time" },
    { name: "(UTC-05:00) Eastern Time (US & Canada)", value: "Eastern Standard Time" },
    { name: "(UTC-04:00) Atlantic Time (Canada)", value: "Atlantic Standard Time" },
    { name: "(UTC-03:00) Brasilia", value: "E. South America Standard Time" },
    { name: "(UTC) Coordinated Universal Time", value: "UTC" },
    { name: "(UTC+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna", value: "W. Europe Standard Time" },
    { name: "(UTC+02:00) Cairo", value: "Egypt Standard Time" },
    { name: "(UTC+03:00) Moscow, St. Petersburg, Volgograd", value: "Russian Standard Time" },
    { name: "(UTC+07:00) Bangkok, Hanoi, Jakarta", value: "SE Asia Standard Time" },
    { name: "(UTC+08:00) Beijing, Chongqing, Hong Kong, Urumqi", value: "China Standard Time" },
    { name: "(UTC+09:00) Osaka, Sapporo, Tokyo", value: "Tokyo Standard Time" },
    { name: "(UTC+10:00) Canberra, Melbourne, Sydney", value: "AUS Eastern Standard Time" },
];

const WINDOWS_LANGUAGES = [
    { name: "English (United States)", value: "en-US" },
    { name: "Vietnamese (Vietnam)", value: "vi-VN" },
    { name: "Japanese (Japan)", value: "ja-JP" },
    { name: "Korean (Korea)", value: "ko-KR" },
    { name: "Chinese (Simplified, China)", value: "zh-CN" },
    { name: "Chinese (Traditional, Taiwan)", value: "zh-TW" },
    { name: "French (France)", value: "fr-FR" },
    { name: "German (Germany)", value: "de-DE" },
    { name: "Russian (Russia)", value: "ru-RU" },
    { name: "Spanish (Spain)", value: "es-ES" },
];

const KEYBOARD_LAYOUTS = [
    { name: "US", value: "0409:00000409" },
    { name: "Vietnamese", value: "042a:0000042a" },
    { name: "Japanese", value: "0411:00000411" },
    { name: "Korean", value: "0412:00000412" },
];

function populateDropdown(id, data, defaultVal) {
    var $el = $('#' + id);
    if ($el.length === 0) return;
    $el.empty();
    data.forEach(function (item) {
        var selected = (item.value === defaultVal || item.name.includes("Hanoi")) ? 'selected' : '';
        $el.append('<option value="' + item.value + '" ' + selected + '>' + item.name + '</option>');
    });
}

// Auto-populate on load
$(document).ready(function () {
    populateDropdown('TimeZone', FULL_TIMEZONES, 'SE Asia Standard Time');
    populateDropdown('UILanguage', WINDOWS_LANGUAGES, 'en-US');
    populateDropdown('InputLocale', KEYBOARD_LAYOUTS, '0409:00000409');

    // Setup Real-time Updates for all inputs
    $('input, select, textarea').on('input change paste keyup', function () {
        if (typeof update === 'function') {
            update();
        }
    });

    // Make ResultXml always visible wrapper if hidden
    $('#ResultXml').show();
});
