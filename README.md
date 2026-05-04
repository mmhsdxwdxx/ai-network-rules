# AI Network Rules

统一维护常用 AI 产品的网络分流规则，并从同一份源规则生成：

- `Surge` 规则列表
- `Clash` 规则集

当前已收录：

- `OpenAI / ChatGPT`
- `Anthropic / Claude`
- `Google-sensitive`
- `xAI / Grok`
- `Cursor`
- `GitHub Copilot`
- `AI-other`（Perplexity、Mistral、Groq、Poe、Meta AI、Dify、v0、Bolt、Lovable、Character.AI、Cohere、Phind、Clipdrop、OpenArt、Jasper、OpenRouter、Cloudflare AI Gateway）

## 目录结构

```text
rules/
  openai-core.txt
  openai-local-extra.txt
  openai-optional.txt
  anthropic-core.txt
  anthropic-local-extra.txt
  anthropic-optional.txt
  google-sensitive-core.txt
  google-sensitive-local-extra.txt
  google-sensitive-optional.txt
  xai-core.txt
  cursor-core.txt
  copilot-core.txt
  ai-other-core.txt

generated/
  surge/
    *.list
  clash/
    *.yaml

scripts/
  build-rules.js
```

## 分层说明

- `core`
  适合长期维护、低副作用、推荐默认启用。
- `local-extra`
  更偏高可用增强，用于补官方链路缺口或提高复杂网络环境下的成功率。
- `optional`
  场景项，通常是支付、邮件、企业 SSO、遥测之类的共享第三方域名，不建议默认启用。

## 生成

```bash
node scripts/build-rules.js
```

生成后会输出：

- `generated/surge/*.list`
- `generated/clash/*.yaml`

## 使用示例

### Surge

```ini
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/openai-core.list,AI服务
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/openai-local-extra.list,AI服务

RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/anthropic-core.list,AI服务
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/anthropic-local-extra.list,AI服务

RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/google-sensitive-core.list,Google稳定
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/google-sensitive-local-extra.list,Google稳定

RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/xai-core.list,AI服务
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/cursor-core.list,AI服务
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/copilot-core.list,AI服务
RULE-SET,https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/surge/ai-other-core.list,AI服务
```

### Clash

```yaml
rule-providers:
  openai-core:
    type: http
    behavior: classical
    url: https://raw.githubusercontent.com/mmhsdxwdxx/ai-network-rules/main/generated/clash/openai-core.yaml
    path: ./providers/openai-core.yaml
    interval: 86400

rules:
  - RULE-SET,openai-core,AI
```

## 维护原则

- 公共长期仓库优先放低副作用规则。
- 精确域名优先，后缀规则次之，不默认使用关键词、ASN、IP 大兜底。
- 新产品线按同样结构追加，不提前创建空规则文件。
