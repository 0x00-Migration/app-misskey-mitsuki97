# Misskey 兼容后端接口（同源 /api）

后端为 `server.ts`，导出 `{ fetch }`，仅处理 `/api/**`，其它路径返回 404。所有响应带 `cache-control: no-store`。

## 统一信封

- 成功：`{ "ok": true, "data": ... }`
- 失败：`{ "ok": false, "error": { "code": "...", "message": "..." } }`，HTTP 状态同步为 4xx/5xx。
- 认证：登录后把 `token` 放到 `Authorization: Bearer <token>`。

## endpoint

| 方法 | 路径 | body / query | data |
|---|---|---|---|
| GET | `/api/meta` | — | `{name:'Misskey',version,adminExists,userCount}` |
| POST | `/api/signup` | `{username,password}` | `{token,user:{id,username,isAdmin}}`，首账号自动 admin |
| POST | `/api/login` | `{username,password}` | 同上；错误 `invalid_credentials` |
| GET | `/api/me` | Bearer | `{user}` |
| POST | `/api/notes/create` | Bearer；`{text,file?:{name,type,data(base64)}}` 或 multipart(`text`+`file`) | note |
| POST | `/api/notes/reply` | Bearer；`{noteId,text}` | note（`replyToId`） |
| POST | `/api/notes/reactions/create` | Bearer；`{noteId,reaction}`，`reaction ∈ 👍 ❤️ 🎉` | `{noteId,reaction,count,reacted}`；同一用户再次点击取消 |
| GET | `/api/notes/timeline` | Bearer | `{notes:note[]}` |
| POST | `/api/follow` | Bearer；`{username}` | `{followed:true}` |
| GET | `/api/notifications` | Bearer | `{notifications:[{id,type,fromUsername,noteId?,createdAt,read}]}` |
| POST | `/api/notifications/read` | Bearer | `{read:true}` |
| GET | `/api/events?since=N` | Bearer；`since` 为上次的 `next` | `{since,next,events:[{seq,type,payload}]}`，`seq` 严格递增，保留最近 1000 条 |
| GET | `/api/files/<id>` | — | 原始图片 bytes，`content-type` 来自上传 |

## note 形状

`{ id, userId, username, text, createdAt, fileUrl?, replyToId?, reactions: { [emoji]: number } }`
`fileUrl` 为同源 `/api/files/<id>`。`reactions` 另有内部键 `by:<userId>` 用于去重，前端只展示 emoji 计数。

## 事件类型

`user.signup` / `note.created` / `note.replied` / `reaction.created` / `follow.created` / `notification.created`。
通知只在**他人**对自己的 reply / reaction / follow 时产生；类型 `reply | reaction | follow`。

## 图片上传两种写法

JSON（base64，默认 6 MiB 上限）：

```js
await fetch('/api/notes/create', {
  method: 'POST',
  headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
  body: JSON.stringify({ text: 'hi', file: { name: 'a.png', type: 'image/png', data: base64 } }),
})
```

multipart（浏览器原生 FormData）：

```js
const form = new FormData()
form.append('text', 'hi')
form.append('file', blob, 'a.png')
await fetch('/api/notes/create', {
  method: 'POST',
  headers: { authorization: 'Bearer ' + token },
  body: form,
})
```

## 轮询示例（2 秒）

```js
let since = 0
setInterval(async () => {
  const r = await fetch('/api/events?since=' + since, { headers: { authorization: 'Bearer ' + token } })
  const { data } = await r.json()
  for (const e of data.events) handle(e)
  since = data.next
}, 2000)
```

## 错误码

`bad_request` 400、`unauthorized` 401、`invalid_credentials` 401、`payload_too_large` 413、`username_taken` 409、`not_found` 404、`unsupported_reaction` 400、`internal` 500。
用户名 `^[A-Za-z0-9_]{2,32}$`，密码至少 6 位，查重不区分大小写。密码以 scrypt(N=16384,r=8,p=1) 哈希存储；token 仅存 sha256。

## 持久化

`ACDE_APP_DATA/state.json` + `ACDE_APP_DATA/uploads/`。state 损坏时自动备份为 `state.json.bad-<ts>` 并从空状态恢复；写入使用 tmp + rename 原子替换。
