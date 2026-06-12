[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$FilePath,

    [switch]$Formal
)

$ErrorActionPreference = 'Stop'

function U([int[]]$codes) {
    return -join ($codes | ForEach-Object { [char]$_ })
}

if (-not (Test-Path -LiteralPath $FilePath)) {
    throw "File not found: $FilePath"
}

$content = Get-Content -Raw -Encoding utf8 -LiteralPath $FilePath
$issues = New-Object System.Collections.Generic.List[string]

function Add-Issue([string]$message) {
    $issues.Add($message)
}

$forbiddenPhrases = @(
    (U @(25105,20808,30830,35748)),
    (U @(25105,20250,26680,23545)),
    'Get-Content',
    (U @(35835,21462,25991,20214)),
    (U @(35835,21462,25991,20214,36807,31243)),
    (U @(21629,20196,36755,20986)),
    (U @(24066,22330,26222,36941,30475,22909)),
    (U @(24066,22330,19968,33268,30475,22909))
)

foreach ($phrase in $forbiddenPhrases) {
    if ($content -match [regex]::Escape($phrase)) {
        Add-Issue "Hit forbidden phrase or tool trace: $phrase"
    }
}

if ($content -notmatch ([regex]::Escape((U @(32467,26524,20542,21521,65306))) + '|' + [regex]::Escape((U @(20020,26102,20542,21521,65306))))) {
    Add-Issue 'Missing result field'
}

if ($content -notmatch ([regex]::Escape((U @(27604,20998,20542,21521,65306))) + '|' + [regex]::Escape((U @(20020,26102,27604,20998,65306))))) {
    Add-Issue 'Missing score field'
}

if ($Formal) {
    if ($content -notmatch [regex]::Escape((U @(20260,20572,47,36180,29575,25552,31034,65306)))) {
        Add-Issue 'Formal output missing injury/odds field'
    }

    $sourceCount = 0
    foreach ($source in @('FanDuel', 'DraftKings', 'bet365')) {
        if ($content -match [regex]::Escape($source)) {
            $sourceCount++
        }
    }

    $downgradePhrase = U @(36180,29575,28304,19981,36275,65292,20165,20316,24369,21442,32771)
    if ($sourceCount -lt 2 -and $content -notmatch [regex]::Escape($downgradePhrase)) {
        Add-Issue 'Formal output lacks two odds sources and no downgrade phrase'
    }

    $strongClaims = @(
        (U @(23448,26041,30830,35748)),
        (U @(24050,30830,35748)),
        (U @(30830,35748,32570,24109)),
        (U @(30830,35748,21487,20986,25112))
    )

    foreach ($claim in $strongClaims) {
        if ($content -match [regex]::Escape($claim) -and $content -notmatch 'https?://') {
            Add-Issue "Strong confirmation phrase without visible source link: $claim"
            break
        }
    }
}
else {
    $downgradeSignals = @(
        (U @(36825,29256,19981,26159,23436,25972,39044,27979)),
        (U @(20020,26102,21028,26029)),
        (U @(24369,21442,32771))
    )

    $hasSignal = $false
    foreach ($signal in $downgradeSignals) {
        if ($content -match [regex]::Escape($signal)) {
            $hasSignal = $true
            break
        }
    }

    if (-not $hasSignal) {
        Add-Issue 'Downgraded output missing explicit downgrade wording'
    }
}

if ($issues.Count -eq 0) {
    Write-Output 'PASS'
    exit 0
}

Write-Output 'FAIL'
$issues | ForEach-Object { Write-Output "- $_" }
exit 1
