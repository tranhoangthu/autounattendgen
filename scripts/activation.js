// Office & Windows Activation Batch Script Generator
// Modify & Prompt with Trần Hoàng Thứ | Code on Antigravity

$(function () {
    // Tab switching
    $('.tab-btn').click(function () {
        var target = $(this).data('tab');
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
        $('.tab-content').removeClass('active');
        $('#' + target).addClass('active');
    });

    // Update preview on any input change
    $('input, select, textarea').on('input change', updatePreview);

    // Initial preview
    updatePreview();

    // Download button
    $('#btnDownload').click(downloadBatch);
});

function updatePreview() {
    var activeTab = $('.tab-content.active').attr('id');
    var script = '';

    if (activeTab === 'tab-office') {
        script = generateOfficeScript();
    } else if (activeTab === 'tab-windows') {
        script = generateWindowsScript();
    } else if (activeTab === 'tab-shortcuts') {
        script = generateShortcutsScript();
    }

    $('#preview').val(script);
}

function generateOfficeScript() {
    var action = $('input[name="officeAction"]:checked').val();
    var key = $('#officeKey').val().trim();
    var cid = $('#officeCID').val().trim();

    var script = '@echo off\n';
    script += 'title Kich hoat Office - Antigravity\n';
    script += 'chcp 65001 >nul\n';
    script += 'color 0A\n';
    script += 'echo ================================================\n';
    script += 'echo    OFFICE ACTIVATION TOOL\n';
    script += 'echo    Modify with Tran Hoang Thu ^| Antigravity\n';
    script += 'echo ================================================\n';
    script += 'echo.\n\n';

    // Find OSPP.VBS
    script += 'echo [1/3] Tim kiem OSPP.VBS...\n';
    script += 'set "OSPP="\n';
    script += 'for /f "tokens=*" %%a in (\'dir /b /s "%ProgramFiles%\\Microsoft Office\\Office*\\OSPP.VBS" 2^>nul\') do set "OSPP=%%a"\n';
    script += 'if "%OSPP%"=="" (\n';
    script += '    for /f "tokens=*" %%a in (\'dir /b /s "%ProgramFiles(x86)%\\Microsoft Office\\Office*\\OSPP.VBS" 2^>nul\') do set "OSPP=%%a"\n';
    script += ')\n';
    script += 'if "%OSPP%"=="" (\n';
    script += '    echo [ERROR] Khong tim thay OSPP.VBS!\n';
    script += '    echo Office chua duoc cai dat hoac phien ban khong ho tro.\n';
    script += '    pause\n';
    script += '    exit /b 1\n';
    script += ')\n';
    script += 'echo [OK] Tim thay: %OSPP%\n';
    script += 'echo.\n\n';

    if (action === 'check') {
        script += 'echo [2/3] Kiem tra trang thai kich hoat...\n';
        script += 'cscript //nologo "%OSPP%" /dstatus\n';
        script += 'echo.\n';
        script += 'echo [3/3] Hoan thanh!\n';
    }
    else if (action === 'online' && key) {
        var formattedKey = key.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (formattedKey.length === 25) {
            formattedKey = formattedKey.match(/.{1,5}/g).join('-');
        }
        script += 'set "KEY=' + formattedKey + '"\n';
        script += 'echo [2/3] Gan Product Key...\n';
        script += 'cscript //nologo "%OSPP%" /inpkey:%KEY%\n';
        script += 'if %errorlevel% neq 0 (\n';
        script += '    echo [ERROR] Gan key that bai!\n';
        script += '    pause\n';
        script += '    exit /b 1\n';
        script += ')\n';
        script += 'echo.\n';
        script += 'echo [3/3] Kich hoat online...\n';
        script += 'cscript //nologo "%OSPP%" /act\n';
        script += 'echo.\n';
        script += 'echo Kiem tra trang thai:\n';
        script += 'cscript //nologo "%OSPP%" /dstatus\n';
    }
    else if (action === 'offline' && cid) {
        var cidClean = cid.replace(/[^0-9]/g, '');
        script += 'set "CID=' + cidClean + '"\n';
        script += 'echo [2/3] Kich hoat voi CID...\n';
        script += 'cscript //nologo "%OSPP%" /actcid:%CID%\n';
        script += 'echo.\n';
        script += 'echo [3/3] Chay lenh activate...\n';
        script += 'cscript //nologo "%OSPP%" /act\n';
        script += 'echo.\n';
        script += 'echo Kiem tra trang thai:\n';
        script += 'cscript //nologo "%OSPP%" /dstatus\n';
    }
    else if (action === 'remove') {
        script += 'echo [2/3] Liet ke cac key da cai...\n';
        script += 'cscript //nologo "%OSPP%" /dstatus\n';
        script += 'echo.\n';
        script += 'echo [3/3] Xoa tat ca key Office...\n';
        script += 'for /f "tokens=2 delims=:" %%a in (\'cscript //nologo "%OSPP%" /dstatus ^| findstr /C:"Last 5"\') do (\n';
        script += '    set "LAST5=%%a"\n';
        script += '    set "LAST5=!LAST5: =!"\n';
        script += '    echo Xoa key: !LAST5!\n';
        script += '    cscript //nologo "%OSPP%" /unpkey:!LAST5!\n';
        script += ')\n';
    }

    script += '\necho.\n';
    script += 'echo ================================================\n';
    script += 'echo Hoan thanh! Nhan phim bat ky de dong.\n';
    script += 'pause >nul\n';

    return script;
}

function generateWindowsScript() {
    var action = $('input[name="winAction"]:checked').val();
    var key = $('#winKey').val().trim();
    var cid = $('#winCID').val().trim();

    var script = '@echo off\n';
    script += 'title Kich hoat Windows - Antigravity\n';
    script += 'chcp 65001 >nul\n';
    script += 'color 0B\n';
    script += 'echo ================================================\n';
    script += 'echo    WINDOWS ACTIVATION TOOL\n';
    script += 'echo    Modify with Tran Hoang Thu ^| Antigravity\n';
    script += 'echo ================================================\n';
    script += 'echo.\n\n';

    if (action === 'check') {
        script += 'echo [1/2] Kiem tra trang thai kich hoat...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /dli\n';
        script += 'echo.\n';
        script += 'echo [2/2] Kiem tra thoi han...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /xpr\n';
    }
    else if (action === 'online' && key) {
        var formattedKey = key.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (formattedKey.length === 25) {
            formattedKey = formattedKey.match(/.{1,5}/g).join('-');
        }
        script += 'set "KEY=' + formattedKey + '"\n';
        script += 'echo [1/3] Gan Product Key...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /ipk %KEY%\n';
        script += 'timeout /t 2 >nul\n';
        script += 'echo.\n';
        script += 'echo [2/3] Kich hoat Windows...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /ato\n';
        script += 'timeout /t 2 >nul\n';
        script += 'echo.\n';
        script += 'echo [3/3] Kiem tra trang thai:\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /dli\n';
    }
    else if (action === 'offline' && cid) {
        var cidClean = cid.replace(/[^0-9]/g, '');
        script += 'set "CID=' + cidClean + '"\n';
        script += 'echo [1/2] Kich hoat voi CID...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /atp %CID%\n';
        script += 'timeout /t 2 >nul\n';
        script += 'echo.\n';
        script += 'echo [2/2] Kiem tra trang thai:\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /dli\n';
    }
    else if (action === 'remove') {
        script += 'echo [1/2] Xoa Product Key...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /upk\n';
        script += 'timeout /t 2 >nul\n';
        script += 'echo.\n';
        script += 'echo [2/2] Xoa key khoi registry...\n';
        script += 'cscript //nologo %windir%\\system32\\slmgr.vbs /cpky\n';
    }
    else if (action === 'mas') {
        script += 'echo Dang tai Microsoft Activation Scripts (MAS)...\n';
        script += 'echo.\n';
        script += 'powershell -Command "irm https://massgrave.dev/get | iex"\n';
        script += 'echo.\n';
        script += 'echo Neu khong hoat dong, truy cap: https://massgrave.dev/\n';
    }

    script += '\necho.\n';
    script += 'echo ================================================\n';
    script += 'echo Hoan thanh! Nhan phim bat ky de dong.\n';
    script += 'pause >nul\n';

    return script;
}

function generateShortcutsScript() {
    var version = $('#shortcutVersion').val();
    var apps = [];

    $('.shortcut-check:checked').each(function () {
        apps.push($(this).val());
    });

    if (apps.length === 0) {
        return ':: Vui long chon it nhat 1 ung dung!';
    }

    var officeVersionMap = {
        '2010': '14.0',
        '2013': '15.0',
        '2016': '16.0',
        '2019': '16.0',
        '2021': '16.0',
        '2024': '16.0'
    };

    var script = '@echo off\n';
    script += 'title Tao Desktop Shortcuts - Antigravity\n';
    script += 'chcp 65001 >nul\n';
    script += 'color 0E\n';
    script += 'echo ================================================\n';
    script += 'echo    OFFICE SHORTCUTS CREATOR\n';
    script += 'echo    Office ' + version + '\n';
    script += 'echo ================================================\n';
    script += 'echo.\n\n';

    var versionPath = officeVersionMap[version] || '16.0';
    var officePath = 'Office' + (version === '2010' ? '14' : '16');

    script += 'set "OFFICE_ROOT=%ProgramFiles%\\Microsoft Office\\root\\\\" + officePath + '"\n';
    script += 'if not exist "%OFFICE_ROOT%" set "OFFICE_ROOT=%ProgramFiles(x86)%\\Microsoft Office\\" + officePath + '"\n';
    script += 'if not exist "%OFFICE_ROOT%" set "OFFICE_ROOT=%ProgramFiles%\\Microsoft Office 15\\root\\" + officePath + '"\n';
    script += 'echo Tim thay Office tai: %OFFICE_ROOT%\n';
    script += 'echo.\n\n';

    var appExeMap = {
        'Word': 'WINWORD.EXE',
        'Excel': 'EXCEL.EXE',
        'PowerPoint': 'POWERPNT.EXE',
        'Outlook': 'OUTLOOK.EXE',
        'Access': 'MSACCESS.EXE',
        'Publisher': 'MSPUB.EXE',
        'OneNote': 'ONENOTE.EXE'
    };

    apps.forEach(function (app) {
        var exe = appExeMap[app];
        script += 'echo [+] Tao shortcut cho ' + app + '...\n';
        script += 'if exist "%OFFICE_ROOT%\\' + exe + '" (\n';
        script += '    powershell "$s=(New-Object -COM WScript.Shell).CreateShortcut(\'%USERPROFILE%\\Desktop\\' + app + '.lnk\');$s.TargetPath=\'%OFFICE_ROOT%\\' + exe + '\';$s.Save()"\n';
        script += '    echo     [OK] Da tao: %USERPROFILE%\\Desktop\\' + app + '.lnk\n';
        script += ') else (\n';
        script += '    echo     [SKIP] Khong tim thay ' + exe + '\n';
        script += ')\n';
        script += 'echo.\n';
    });

    script += 'echo ================================================\n';
    script += 'echo Hoan thanh! Kiem tra Desktop cua ban.\n';
    script += 'pause\n';

    return script;
}

function downloadBatch() {
    var script = $('#preview').val();
    var activeTab = $('.tab-content.active').attr('id');
    var filename = 'script.bat';

    if (activeTab === 'tab-office') {
        filename = 'activate_office.bat';
    } else if (activeTab === 'tab-windows') {
        filename = 'activate_windows.bat';
    } else if (activeTab === 'tab-shortcuts') {
        filename = 'create_shortcuts.bat';
    }

    var blob = new Blob([script], { type: 'text/plain;charset=utf-8' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

// Format key as user types
$('#officeKey, #winKey').on('input', function () {
    var val = $(this).val().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (val.length > 25) val = val.substr(0, 25);
    var formatted = val.match(/.{1,5}/g);
    if (formatted) {
        $(this).val(formatted.join('-'));
    }
});

// Format CID as user types
$('#officeCID, #winCID').on('input', function () {
    var val = $(this).val().replace(/[^0-9]/g, '');
    if (val.length > 48) val = val.substr(0, 48);
    var formatted = val.match(/.{1,6}/g);
    if (formatted) {
        $(this).val(formatted.join('-'));
    }
});
