import{I as e,V as t,_ as n,b as r,d as i,et as a,f as o,l as s,tt as c,u as l,v as u}from"./rPC8JM0De-709pnLd3.js";import{c as d,g as f,j as p,pt as m}from"./rPC8JM0De-BhC1m9O2.js";import"./rPC8JM0De-CL0JA6zr.js";import{i as h}from"./rPC8JM0De-DtACwrkW.js";import{Z as g,_,mt as v,n as y,nt as b,o as x,p as S,t as C,tt as w,vt as T}from"./rPC8JM0De-D7UvorjX.js";import{t as E}from"./rPC8JM0De-De5LyntN.js";import{t as O}from"./rPC8JM0De-BZmawfPG.js";import{t as k}from"./rPC8JM0De-vaDrFjK9.js";import{t as A}from"./rPC8JM0De-DvsmlNkd.js";import"./rPC8JM0De-BDNMzG2s.js";var j={class:`_spacer`,style:{"--MI_SPACER-w":`700px`}},M={class:`_gaps`},N={class:`_spacer`},P={class:`_buttons`},F=r({__name:`flash-edit`,props:{id:{}},async setup(r){let F,I,L=`/// @ ${h}

var name = ""

Ui:render([
	Ui:C:textInput({
		label: "Your name"
		onInput: @(v) { name = v }
	})
	Ui:C:button({
		text: "Hello"
		onClick: @() {
			Mk:dialog(null, \`Hello, {name}!\`)
		}
	})
])
`,R=`/// @ ${h}
// ユーザーごとに日替わりのおみくじのプリセット

// 選択肢
let choices = [
	"ｷﾞｶﾞ吉"
	"大吉"
	"吉"
	"中吉"
	"小吉"
	"末吉"
	"凶"
	"大凶"
]

// シードが「PlayID+ユーザーID+今日の日付」である乱数生成器を用意
let random = Math:gen_rng(\`{THIS_ID}{USER_ID}{Date:year()}{Date:month()}{Date:day()}\`)

// ランダムに選択肢を選ぶ
let chosen = choices[random(0, (choices.len - 1))]

// 結果のテキスト
let result = \`今日のあなたの運勢は **{chosen}** です。\`

// UIを表示
Ui:render([
	Ui:C:container({
		align: 'center'
		children: [
			Ui:C:mfm({ text: result })
			Ui:C:postFormButton({
				text: "投稿する"
				rounded: true
				primary: true
				form: {
					text: \`{result}{Str:lf}{THIS_URL}\`
				}
			})
		]
	})
])
`,z=`/// @ ${h}
// 巻き戻し可能な文字シャッフルのプリセット

let string = "ペペロンチーノ"
let length = string.len

// 過去の結果を保存しておくやつ
var results = []

// どれだけ巻き戻しているか
var cursor = 0

@main() {
	if (cursor != 0) {
		results = results.slice(0, (cursor + 1))
		cursor = 0
	}

	let chars = []
	for (let i, length) {
		let r = Math:rnd(0, (length - 1))
		chars.push(string.pick(r))
	}
	let result = chars.join("")

	results.push(result)

	// UIを表示
	render(result)
}

@back() {
	cursor = cursor + 1
	let result = results[results.len - (cursor + 1)]
	render(result)
}

@forward() {
	cursor = cursor - 1
	let result = results[results.len - (cursor + 1)]
	render(result)
}

@render(result) {
	Ui:render([
		Ui:C:container({
			align: 'center'
			children: [
				Ui:C:mfm({ text: result })
				Ui:C:buttons({
					buttons: [{
						text: "←"
						disabled: !(results.len > 1 && (results.len - cursor) > 1)
						onClick: back
					}, {
						text: "→"
						disabled: !(results.len > 1 && cursor > 0)
						onClick: forward
					}, {
						text: "引き直す"
						onClick: main
					}]
				})
				Ui:C:postFormButton({
					text: "投稿する"
					rounded: true
					primary: true
					form: {
						text: \`{result}{Str:lf}{THIS_URL}\`
					}
				})
			]
		})
	])
}

main()
`,B=`/// @ ${h}
let title = '地理クイズ'

let qas = [{
	q: 'オーストラリアの首都は？'
	choices: ['シドニー', 'キャンベラ', 'メルボルン']
	a: 'キャンベラ'
	aDescription: '最大の都市はシドニーですが首都はキャンベラです。'
}, {
	q: '国土面積2番目の国は？'
	choices: ['カナダ', 'アメリカ', '中国']
	a: 'カナダ'
	aDescription: '大きい順にロシア、カナダ、アメリカ、中国です。'
}, {
	q: '二重内陸国ではないのは？'
	choices: ['リヒテンシュタイン', 'ウズベキスタン', 'レソト']
	a: 'レソト'
	aDescription: 'レソトは(一重)内陸国です。'
}, {
	q: '閘門がない運河は？'
	choices: ['キール運河', 'スエズ運河', 'パナマ運河']
	a: 'スエズ運河'
	aDescription: 'スエズ運河は高低差がないので閘門はありません。'
}]

let qaEls = [Ui:C:container({
	align: 'center'
	children: [
		Ui:C:text({
			size: 1.5
			bold: true
			text: title
		})
	]
})]

var qn = 0
each (let qa, qas) {
	qn += 1
	qa.id = Util:uuid()
	qaEls.push(Ui:C:container({
		align: 'center'
		bgColor: '#000'
		fgColor: '#fff'
		padding: 16
		rounded: true
		children: [
			Ui:C:text({
				text: \`Q{qn} {qa.q}\`
			})
			Ui:C:select({
				items: qa.choices.map(@(c) {{ text: c, value: c }})
				onChange: @(v) { qa.userAnswer = v }
			})
			Ui:C:container({
				children: []
			}, \`{qa.id}:a\`)
		]
	}, qa.id))
}

@finish() {
	var score = 0

	each (let qa, qas) {
		let correct = qa.userAnswer == qa.a
		if (correct) score += 1
		let el = Ui:get(\`{qa.id}:a\`)
		el.update({
			children: [
				Ui:C:text({
					size: 1.2
					bold: true
					color: if (correct) '#f00' else '#00f'
					text: if (correct) '🎉正解' else '不正解'
				})
				Ui:C:text({
					text: qa.aDescription
				})
			]
		})
	}

	let result = \`{title}の結果は{qas.len}問中{score}問正解でした。\`
	Ui:get('footer').update({
		children: [
			Ui:C:postFormButton({
				text: '結果を共有'
				rounded: true
				primary: true
				form: {
					text: \`{result}{Str:lf}{THIS_URL}\`
				}
			})
		]
	})
}

qaEls.push(Ui:C:container({
	align: 'center'
	children: [
		Ui:C:button({
			text: '答え合わせ'
			primary: true
			rounded: true
			onClick: finish
		})
	]
}, 'footer'))

Ui:render(qaEls)
`,V=`/// @ ${h}
// APIリクエストを行いローカルタイムラインを表示するプリセット

@fetch() {
	Ui:render([
		Ui:C:container({
			align: 'center'
			children: [
				Ui:C:text({ text: "読み込み中..." })
			]
		})
	])

	// タイムライン取得
	let notes = Mk:api("notes/local-timeline", {})

	// それぞれのノートごとにUI要素作成
	let noteEls = []
	each (let note, notes) {
		// 表示名を設定していないアカウントはidを表示
		let userName = if Core:type(note.user.name) == "str" note.user.name else note.user.username
		// リノートもしくはメディア・投票のみで本文が無いノートに代替表示文を設定
		let noteText = if Core:type(note.text) == "str" note.text else "（リノートもしくはメディア・投票のみのノート）"

		let el = Ui:C:container({
			bgColor: "#444"
			fgColor: "#fff"
			padding: 10
			rounded: true
			children: [
				Ui:C:mfm({
					text: userName
					bold: true
				})
				Ui:C:mfm({
					text: noteText
				})
			]
		})
		noteEls.push(el)
	}

	// UIを表示
	Ui:render([
		Ui:C:text({ text: "ローカル タイムライン" })
		Ui:C:button({
			text: "更新"
			onClick: @() {
				fetch()
			}
		})
		Ui:C:container({
			children: noteEls
		})
	])
}

fetch()
`,H=T(),U=r,W=f(null);U.id&&(W.value=([F,I]=a(()=>E(`flash/show`,{flashId:U.id})),F=await F,I(),F));let G=f(W.value?.title??`New Play`),K=f(W.value?.summary??``),q=f([]),{model:J,def:Y}=g({items:[{label:"Public",value:`public`},{label:"Private",value:`private`}],initialValue:W.value?.visibility??`public`}),X=f(W.value?.script??L);function Z(e){_([{text:`Omikuji`,action:()=>{X.value=R}},{text:`Shuffle`,action:()=>{X.value=z}},{text:`Quiz`,action:()=>{X.value=B}},{text:`Timeline viewer`,action:()=>{X.value=V}}],e.currentTarget??e.target)}async function Q(){if(W.value!=null)y(`flash/update`,{flashId:W.value.id,title:G.value,summary:K.value,permissions:q.value,script:X.value,visibility:J.value});else{let e=await y(`flash/create`,{title:G.value,summary:K.value,permissions:q.value,script:X.value,visibility:J.value});H.push(`/play/:id/edit`,{params:{id:e.id}})}}function $(){W.value==null?C({text:`Please save`}):S(`/play/${W.value.id}`)}async function ee(){if(W.value==null)return;let{canceled:e}=await x({type:`warning`,text:(({x})=>("Are you sure that you want to delete \""+x+"\"?"))({x:W.value.title})});e||(await y(`flash/delete`,{flashId:W.value.id}),H.push(`/play`))}let te=s(()=>[]),ne=s(()=>[]);return O(()=>({title:W.value?`${"Edit Play"}: ${W.value.title}`:"Create Play"})),(r,a)=>{let s=t(`PageWithHeader`);return e(),i(s,{actions:te.value,tabs:ne.value},{footer:c(()=>[l(`div`,{class:`xg9Cy`},[l(`div`,N,[l(`div`,P,[u(v,{primary:``,onClick:Q},{default:c(()=>[a[5]||=l(`i`,{class:`ti ti-check`},null,-1),n(` `+m("Save"),1)]),_:1}),u(v,{onClick:$},{default:c(()=>[a[6]||=l(`i`,{class:`ti ti-eye`},null,-1),n(` `+m("Show"),1)]),_:1}),W.value?(e(),i(v,{key:0,danger:``,onClick:ee},{default:c(()=>[a[7]||=l(`i`,{class:`ti ti-trash`},null,-1),n(` `+m("Delete"),1)]),_:1})):o(``,!0)])])],2)]),default:c(()=>[l(`div`,j,[l(`div`,M,[u(b,{modelValue:G.value,"onUpdate:modelValue":a[0]||=e=>G.value=e},{label:c(()=>[n(m("Title"),1)]),_:1},8,[`modelValue`]),u(w,{modelValue:p(J),"onUpdate:modelValue":a[1]||=e=>d(J)?J.value=e:null,items:p(Y)},{label:c(()=>[n(m("Visibility"),1)]),caption:c(()=>[n(m("Putting it private means it won't be visible on your profile, but anyone that has the URL can still access it."),1)]),_:1},8,[`modelValue`,`items`]),u(k,{modelValue:K.value,"onUpdate:modelValue":a[2]||=e=>K.value=e,mfmAutocomplete:!0,mfmPreview:!0},{label:c(()=>[n(m("Description"),1)]),_:1},8,[`modelValue`]),u(v,{primary:``,onClick:Z},{default:c(()=>[n(m("Choose from presets"),1),a[4]||=l(`i`,{class:`ti ti-chevron-down`},null,-1)]),_:1}),u(A,{modelValue:X.value,"onUpdate:modelValue":a[3]||=e=>X.value=e,lang:`is`},{label:c(()=>[n(m("Script"),1)]),_:1},8,[`modelValue`])])])]),_:1},8,[`actions`,`tabs`])}}});export{F as default};