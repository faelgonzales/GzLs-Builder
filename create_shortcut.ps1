$s = New-Object -ComObject WScript.Shell
$desktopPath = [Environment]::GetFolderPath('Desktop')
$shortcut = $s.CreateShortcut($desktopPath + '\GzLs Builder (Dev).lnk')
$shortcut.TargetPath = 'C:\Users\Admin\Desktop\GzLs-Builder\dev.bat'
$shortcut.WorkingDirectory = 'C:\Users\Admin\Desktop\GzLs-Builder'
$shortcut.Description = 'GzLs Builder (Modo Desenvolvimento)'
$shortcut.Save()
