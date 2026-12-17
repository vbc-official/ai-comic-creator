<#
.SYNOPSIS
PowerShell runner for ai-comic-creator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-comic-creator'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Có một ý tưởng câu chuyện, mẩu hội thoại hài hước hoặc tình huống đời thường và muốn chuyển thành truyện tranh nhiều khung hình',
    'Gặp vấn đề nhân vật bị biến đổi ngoại hình qua từng khung hình khi vẽ bằng AI (đổi kiểu tóc, đổi màu áo, lệch nét mặt)',
    'Chưa biết cách chia nhịp (pacing), chọn góc máy (shot/angle), viết hiệu ứng âm thanh (SFX) hoặc sắp xếp thứ tự bong bóng thoại (reading order) cho dễ đọc trên điện thoại'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Comic Creator - Turn story ideas into multi-panel comics | Chuyển ý tưởng thành truyện tranh'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
