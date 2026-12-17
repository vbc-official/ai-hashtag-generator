<#
.SYNOPSIS
PowerShell runner for ai-hashtag-generator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-hashtag-generator'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'English:',
    'Preparing hashtag sets for TikTok, Instagram Reels/Posts, LinkedIn, YouTube Shorts, or Shopee/e-commerce listings',
    'Auditing an existing hashtag list to remove overly generic spam tags or shadowbanned terms'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Hashtag Generator - Generate tiered niche, broad, and branded hashtag sets for maximum organic reach | Tạo bộ hashtag phân tầng theo ngách, xu hướng và thương hiệu tối ưu hiển thị'; Fields = ($Fields -join ', ') } | Format-List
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
