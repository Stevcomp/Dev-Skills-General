# Diagnóstico pelo PowerShell
```powershell
Get-Location
Get-ChildItem -Force
Get-Command git,node,php,py -ErrorAction SilentlyContinue
Get-ChildItem -Recurse -Filter *.php | Select-String -SimpleMatch 'vRecebido'
```
Use Tab para completar caminhos e seta para cima para recuperar um comando. Se o PHP do XAMPP não aparecer no PATH, teste diretamente:
```powershell
& 'C:\xampp\php\php.exe' -v
& 'C:\xampp\php\php.exe' -l .\Dashboard.php
```
A opção -l valida sintaxe. Execute também os testes funcionais do projeto.
