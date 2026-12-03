import"./rPC8JM0De-CL0JA6zr.js";var t=e=>`/notes/${e.id}`,n=(t,r)=>{let i=Object.assign({showFiles:!0,showPoll:!0,showReply:!0,showRenote:!0},r);if(t==null)return``;if(`deletedAt`in t&&t.deletedAt)return`(${"已删除的帖子"})`;if(`isHidden`in t&&t.isHidden)return`(${"隐藏的帖子"})`;let a=``;return t.cw==null?a+=t.text?t.text:``:a+=t.cw,i.showFiles&&(t.files||[]).length!==0&&(a+=` (${(({n})=>(n+" 个文件"))({n:t.files.length})})`),i.showPoll&&t.poll&&(a+=` (${"投票"})`),i.showReply&&t.replyId&&(t.reply?a+=`\n\nRE: ${n(t.reply)}`:a+=`

RE: ...`),i.showRenote&&t.renoteId&&(t.renote?a+=`\n\nRN: ${n(t.renote)}`:a+=`

RN: ...`),a.trim()};export{t as n,n as t};