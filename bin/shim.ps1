$exe = Get-Command node -ErrorAction SilentlyContinue
if ($exe) {
    $args = @() + $args;
    $cmd = "$exe -e " + $args -join(' ');
    Invoke-Expression $cmd
}
