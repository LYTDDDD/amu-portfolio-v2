# 项目协作说明

始终使用简体中文沟通。

## Antigravity CLI

本项目可通过 `agy.exe` 调用 Antigravity CLI。使用规则：

- 必须使用非交互模式 `-p`，不要使用 `-i`，避免交互模式卡住。
- 每次调用都必须添加 `--print-timeout`。
- 复杂任务拆成小步骤，每步单独调用一次 `agy.exe -p`。
- 在 PowerShell 中优先直接执行 `agy.exe`；当前环境下 `Get-Command agy.exe` 可发现命令。
- 带 `--add-dir` 调用会把项目目录上下文交给外部服务；执行前必须确认用户明确授权该次调用。

常用命令：

```powershell
agy.exe -p "你的问题" --print-timeout 30s
```

带工作目录：

```powershell
agy.exe -p "你的问题" --add-dir "C:\Users\L\Documents\openai_project\amu-portfolio-v2" --print-timeout 30s
```

继续上次对话：

```powershell
agy.exe -c -p "继续" --print-timeout 30s
```

## GitHub CLI

仓库地址：

```text
https://github.com/LYTDDDD/amu-portfolio-v2
```

常用命令：

```powershell
gh repo view LYTDDDD/amu-portfolio-v2
gh pr list
gh pr create --title "标题" --body "描述"
```

如果 `gh auth status` 显示 token 失效，需要先重新登录后再执行需要认证的 GitHub 操作。
