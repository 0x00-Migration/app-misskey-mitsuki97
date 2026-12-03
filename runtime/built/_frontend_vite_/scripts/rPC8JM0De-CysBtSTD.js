import{t as e}from"./rPC8JM0De-QRr12Ow6.js";import"./rPC8JM0De-CL0JA6zr.js";var t=e=>`/notes/${e.id}`,n=(t,r)=>{let i=Object.assign({showFiles:!0,showPoll:!0,showReply:!0,showRenote:!0},r);if(t==null)return``;if(`deletedAt`in t&&t.deletedAt)return`(${e.ts.deletedNote})`;if(`isHidden`in t&&t.isHidden)return`(${e.ts.invisibleNote})`;let a=``;return t.cw==null?a+=t.text?t.text:``:a+=t.cw,i.showFiles&&(t.files||[]).length!==0&&(a+=` (${e.tsx.withNFiles({n:t.files.length})})`),i.showPoll&&t.poll&&(a+=` (${e.ts.poll})`),i.showReply&&t.replyId&&(t.reply?a+=`\n\nRE: ${n(t.reply)}`:a+=`

RE: ...`),i.showRenote&&t.renoteId&&(t.renote?a+=`\n\nRN: ${n(t.renote)}`:a+=`

RN: ...`),a.trim()};export{t as n,n as t};