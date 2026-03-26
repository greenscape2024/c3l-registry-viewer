$Port=8080
$Root="C:\C3L_VIEWER"

$test=Test-NetConnection localhost -Port $Port

if(-not $test.TcpTestSucceeded){
Start-Process powershell -ArgumentList "cd $Root; python -m http.server $Port"
}

powershell -File C:\C3L_VIEWER\c3l_git_sync.ps1
