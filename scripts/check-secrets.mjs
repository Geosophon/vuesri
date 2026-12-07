#!/usr/bin/env node
/**
 * 防回归：源码里不允许出现真实的密钥、token 与内网地址
 *
 * 用法：`node scripts/check-secrets.mjs`（CI 在构建前执行，命中即 exit 1）
 *
 * 命中后只有两种改法：
 * 1. 把值搬到环境变量（docs 侧读 `demoEnv` / `import.meta.env`，库侧由使用方传入）；
 * 2. 确实要留一个示例值，用 `YOUR_XXX` / `demo.invalid` 这类明显占位符。
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

/** 停用词：出现这些说明是占位符或运行时取值，不是真密钥 */
const ALLOW = [
  'demoEnv.',
  'import.meta.env',
  'process.env',
  'YOUR_',
  'xxxx',
  'example',
  'demo.invalid',
  'check-secrets',
]

const RULES = [
  {
    name: '私网 IP',
    // 10.x / 172.16-31.x / 192.168.x
    re: /\b(?:10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])|192\.168)\.\d{1,3}\.\d{1,3}\b/g,
  },
  {
    name: 'ArcGIS API key',
    re: /AAPK[0-9A-Za-z_-]{20,}/g,
  },
  {
    name: '天地图 tk（32 位 hex）',
    re: /\btk\s*[=:]\s*['"`]?[0-9a-fA-F]{32}\b/g,
  },
  {
    name: 'URL 上的 key= / token=（长随机串）',
    re: /[?&](?:key|token)=\s*['"`]?[0-9A-Za-z]{20,}/g,
  },
  {
    name: '硬编码 token 字面量（32 位以上）',
    re: /\btoken\s*[:=]\s*['"`][0-9A-Za-z]{24,}['"`]/g,
  },
  {
    name: '裸的 32 位 hex 字面量（天地图 tk / 瓦片 token 常见形态）',
    re: /['"`][0-9a-fA-F]{32}['"`]/g,
  },
  {
    name: '公司自有公网域名（同样不该写进源码）',
    re: /\b(?:[a-z0-9-]+\.)*zjsophon\.com\b|\bskzz\.cn\b/g,
  },
]

/** 文本类文件才扫，二进制直接跳过 */
const TEXT = /\.(?:ts|tsx|js|mjs|cjs|mts|vue|json|md|yml|yaml|css|scss|html|txt|env|example)$|(?:^|\/)\.[^/]+$/

const listFiles = () => {
  try {
    return execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
      .split('\0')
      .filter(Boolean)
  } catch {
    console.error('[check-secrets] 无法执行 git ls-files，请在仓库根目录运行')
    process.exit(2)
  }
}

const problems = []

for (const file of listFiles()) {
  if (!TEXT.test(file)) continue

  let text
  try {
    text = readFileSync(file, 'utf8')
  } catch {
    continue
  }

  const lines = text.split('\n')
  for (const rule of RULES) {
    lines.forEach((line, index) => {
      if (ALLOW.some(keyword => line.includes(keyword))) return
      rule.re.lastIndex = 0
      const match = rule.re.exec(line)
      if (!match) return
      problems.push({
        file,
        line: index + 1,
        rule: rule.name,
        hit: match[0].slice(0, 60),
      })
    })
  }
}

if (problems.length) {
  console.error(`\n[check-secrets] 发现 ${problems.length} 处疑似密钥 / 内网地址：\n`)
  for (const p of problems) {
    console.error(`  ${p.file}:${p.line}  [${p.rule}]  ${p.hit}`)
  }
  console.error('\n请改用环境变量（docs 侧 demoEnv / 库侧调用方传入），不要提交真实值。\n')
  process.exit(1)
}

console.log('[check-secrets] 通过：未发现硬编码密钥与内网地址')
