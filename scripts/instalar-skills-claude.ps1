[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$LegacySkillNames = @(
    "gzls-snes-development",
    "gzls-asset-pipeline",
    "gzls-game-design",
    "gzls-rom-validation",
    "gzls-project-architecture"
)

function Invoke-Git {
    param([Parameter(Mandatory=$true)][string[]]$GitArgs)
    & git @GitArgs
    if ($LASTEXITCODE -ne 0) {
        throw "Falha no comando git $($GitArgs -join ' '). Código: $LASTEXITCODE"
    }
}

$Root = (& git rev-parse --show-toplevel 2>$null)
if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($Root)) {
    throw "Execute este script de dentro do clone Git do GzLs-Builder."
}
$Root = [System.IO.Path]::GetFullPath($Root.Trim())
Set-Location $Root

$Remote = (& git remote get-url origin 2>$null)
if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($Remote)) {
    throw "Não foi possível identificar o remote origin."
}
$NormalizedRemote = $Remote.Trim().TrimEnd("/")
if ($NormalizedRemote -notin @(
    "https://github.com/faelgonzales/GzLs-Builder",
    "https://github.com/faelgonzales/GzLs-Builder.git",
    "git@github.com:faelgonzales/GzLs-Builder",
    "git@github.com:faelgonzales/GzLs-Builder.git"
)) {
    throw "O remote origin não corresponde ao repositório esperado: $Remote"
}

$Status = (& git status --porcelain)
if ($LASTEXITCODE -ne 0) { throw "Não foi possível verificar o estado do Git." }
if (-not [string]::IsNullOrWhiteSpace(($Status -join [Environment]::NewLine))) {
    throw "Existem alterações locais não commitadas. Preserve/commit/stash manualmente antes de sincronizar. Nada foi apagado."
}

Write-Host "Repositório confirmado: $Root" -ForegroundColor Cyan
Write-Host "Buscando atualizações oficiais da branch master..."
Invoke-Git -GitArgs @("fetch", "origin")
Invoke-Git -GitArgs @("switch", "master")
Invoke-Git -GitArgs @("pull", "--ff-only", "origin", "master")

# Remove SOMENTE as cinco pastas legadas com nomes exatos dentro de <repo>\skills.
# Não toca em .claude, skills de terceiros, configurações globais, projetos ou arquivos pessoais.
$LegacyRoot = Join-Path $Root "skills"
foreach ($Name in $LegacySkillNames) {
    $Candidate = Join-Path $LegacyRoot $Name
    if (Test-Path -LiteralPath $Candidate) {
        $Resolved = (Resolve-Path -LiteralPath $Candidate).Path
        $ExpectedParent = [System.IO.Path]::GetFullPath($LegacyRoot)
        if (-not $Resolved.StartsWith($ExpectedParent, [System.StringComparison]::OrdinalIgnoreCase)) {
            throw "Caminho fora da pasta legada permitida; limpeza cancelada: $Resolved"
        }
        Remove-Item -LiteralPath $Resolved -Recurse -Force
        Write-Host "Removida cópia legada: skills\$Name"
    }
}

$OfficialRoot = Join-Path $Root ".claude\skills"
foreach ($Name in $LegacySkillNames) {
    $SkillFile = Join-Path (Join-Path $OfficialRoot $Name) "SKILL.md"
    if (-not (Test-Path -LiteralPath $SkillFile -PathType Leaf)) {
        throw "Skill oficial ausente após sincronização: $SkillFile"
    }
    $Content = Get-Content -LiteralPath $SkillFile -Raw
    if ($Content -notmatch "(?m)^name:\s*$([regex]::Escape($Name))\s*$") {
        throw "Frontmatter inválido ou nome incorreto em: $SkillFile"
    }
    Write-Host "OK: .claude\skills\$Name\SKILL.md" -ForegroundColor Green
}

Write-Host ""
Write-Host "Sincronização concluída. As cinco Skills oficiais estão em .claude\skills." -ForegroundColor Green
Write-Host "Abra uma NOVA sessão do Claude Code com a raiz deste repositório como diretório de trabalho."
