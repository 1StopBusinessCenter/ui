<script lang="ts">
	import PortalShell from './portal-shell.svelte';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import PlayIcon from '@lucide/svelte/icons/play';

	/** こう頼むと、こう返ってくる（文面は叩き台のまま） */
	const examples = [
		{
			tab: ['会社を', '調べる'],
			image: 'research',
			ask: '来週お会いする会社の事業内容と最近のニュースを、商談前に読めるようにまとめて',
			answer: '商談前のまとめをつくりました。',
			rows: [
				['事業内容', '何をしている会社か、3行で'],
				['最近のニュース', '出典のリンクつきで'],
				['聞いておきたいこと', '商談で使える質問を3つ']
			],
			team: 'まとめ方を共有して、だれでも同じ項目で商談の準備ができる'
		},
		{
			tab: ['メールを', '書く'],
			image: 'email',
			ask: '納期が1週間延びることをお詫びするメールを、丁寧に書いて',
			answer: 'お詫びメールの下書きです。',
			rows: [
				['件名', 'ひと目で用件がわかる長さで'],
				['本文', 'お詫び、理由、新しい納期の順に'],
				['要確認', '日付など、確かめてほしい箇所に印']
			],
			team: 'うまくいった書き方を共有して、言葉づかいをそろえられる'
		},
		{
			tab: ['比較表を', 'つくる'],
			image: 'compare',
			ask: '競合3社の料金と特長を、Excelの表にまとめて',
			answer: '3社の比較表ができました。',
			rows: [
				['料金', '月額と初期費用を横並びに'],
				['特長', '違いがわかるように短く'],
				['ファイル', '比較表.xlsx']
			],
			team: '比べる項目を共有して、担当が変わっても同じ形の表にできる'
		},
		{
			tab: ['ページを', '確かめる'],
			image: 'review',
			ask: 'このページを開いて、内容に気になるところがないか確認して',
			answer: 'AI専用のパソコンでページを開き、確認しました。',
			rows: [
				['見た範囲', '開いたページと、読んだところ'],
				['気になる点', '直したほうがよい箇所と理由'],
				['未確認', '確かめられなかったこと']
			],
			team: '確認する観点を共有して、チーム全員が同じ目線で見られる'
		}
	];
	let selected = $state(0);
	const example = $derived(examples[selected]);

	const video = [
		['0:08', 'ポータルから開く'],
		['0:16', '頼みごとを書いて送る'],
		['0:28', '返ってきた内容を見る'],
		['0:40', '「もう少し短く」と直してもらう']
	];
	const compare = [
		['契約', '使う人が、それぞれ', '会社が、まとめて'],
		['使える人', '本人だけ', '招待したメンバー'],
		['任せる範囲', '本人が決める', '「見るだけ」から「管理」まで、人ごとに決める'],
		['作業の承認', '本人', '社長など、会社が決めた人']
	];
	const points = [
		[
			'会社ごとに、環境を分けています',
			'ワークスペースは組織ごとに用意し、データを他社と共有しません。'
		],
		['権限を分けて、社員に渡せます', 'メンバーを招待して、チーム全員で使えます。'],
		['使われ方を、ひとつの画面で見る', '招待も利用状況の確認も、管理画面で行えます。']
	];
	const prices = [
		['2～3名', '16,280円', '3,278円', '2名で22,836円'],
		['4～7名', '21,780円', '3,278円', '4名で34,892円'],
		['8名以上', '個別にお見積もり', '3,278円', '個別にお見積もり']
	];
	const steps = [
		['規約の確認と、お支払い方法の登録', '組織の管理者の方が、利用規約に同意して登録します。'],
		['人数などを入力して、申し込み', 'ワークスペース名、利用人数、連絡先を確認します。'],
		[
			'準備ができたら、利用開始',
			'ポータルから開きます。操作方法はチャット画面のヘルプで確認できます。'
		]
	];
	const faq = [
		[
			'「秘書代行」とは何が違いますか。',
			'秘書代行は、会社にかかってきた電話に対応するサービスです。ワンストップAIボットは、調べものや文章づくりをチャットで頼むAIです。'
		],
		[
			'AIを使ったことがなくても、使えますか。',
			'チャットに日本語で書いて送ります。人に頼むときと同じ書き方で大丈夫です。'
		],
		['1名で申し込めますか。', '2名からのご利用です。'],
		['だれが申し込めますか。', '組織の管理者の方が、会員ポータルから申し込めます。']
	];
</script>

<PortalShell
	current="サービス"
	crumbs={[{ label: 'ホーム' }, { label: 'サービス' }, { label: 'ワンストップAIボット' }]}
>
	<!-- 主役: ホームのスライドと同じ黒地＋オレンジの輪 -->
	<section
		class="pc-slide--dark grid items-center gap-6 rounded-[40px] border p-6 text-white md:grid-cols-[1.15fr_1fr] md:rounded-[56px] md:p-12"
		style="background-color:#0c0c0c"
	>
		<div class="flex flex-col items-start gap-4">
			<span class="pc-chip pc-chip--on-dark">NEW</span>
			<h1 class="flex flex-col gap-3 font-black">
				<span class="text-lg md:text-xl"
					>ワンストップ<span class="text-(--pc-orange)">AIボット</span></span
				>
				<span
					><span class="bot-hero-lead">少人数の会社のための、</span><span class="bot-hero-main"
						>仕事用AI。</span
					></span
				>
			</h1>
			<p class="text-sm leading-loose text-[#d6d6d6] md:text-base">
				調べもの、文章づくり、資料づくり。<br />人に頼むように書くだけで、下ごしらえまで進みます。
			</p>
			<div class="flex flex-wrap gap-3">
				<a href="#bot-steps" class="pc-btn pc-btn--orange"
					>申し込む<ArrowRightIcon class="size-4" /></a
				>
				<a href="#bot-video" class="pc-btn pc-btn--on-dark">60秒の動画を見る</a>
			</div>
			<p class="text-xs text-[#d6d6d6]">2名から利用可能・月額22,836円（税込）～</p>
		</div>
		<img
			src="/ai-bot/chat.webp"
			alt="ワンストップAIボットのキャラクター"
			class="mx-auto w-full max-w-sm"
		/>
	</section>

	<section class="bot-together" aria-labelledby="bot-trouble">
		<div class="bot-together__lead">
			<img src="/ai-bot/brief.webp" alt="" />
			<div>
				<p class="pc-label">TOGETHER</p>
				<h2 id="bot-trouble" class="font-black">
					<span>使えば使うほど、</span><span>会社の力になる。</span>
				</h2>
			</div>
			<p>
				ワンストップAIボットは、会社で契約して、みんなで使う仕事用のAIです。調べもの、文章づくり、資料づくりは、人に頼むように書くだけで、下ごしらえまで進みます。うまくいった手順はチームで共有でき、任せる範囲はメンバーごとに決められます。
			</p>
			<p class="font-bold">みんなで使って、うちの会社の頼れるアシスタントをつくりましょう。</p>
		</div>
		<div class="bot-together__detail">
			<div class="bot-together__box">
				<h3>各自が別々のAIを使うと</h3>
				<ul>
					<li>会社の説明を、それぞれがやり直す</li>
					<li>うまくいった頼み方が、本人の手元に残る</li>
					<li>仕上がりが、人によって変わる</li>
				</ul>
			</div>
			<p class="bot-together__arrow" aria-hidden="true">▼</p>
			<div class="bot-together__box bot-together__box--on">
				<h3>ワンストップAIボットを、みんなで使うと</h3>
				<ul>
					<li>うまくいった手順（Skills）を、チームで共有できる</li>
					<li>外部サービスとの接続を、チームで使い回せる</li>
					<li>メンバーごとに、任せる範囲を決められる</li>
				</ul>
			</div>
		</div>
	</section>

	<section class="mt-8 flex flex-col gap-4" aria-labelledby="bot-examples">
		<div>
			<p class="pc-label">EXAMPLES</p>
			<h2 id="bot-examples" class="text-xl font-black">
				<span>こう頼むと、</span><span>こう返ってきます。</span>
			</h2>
		</div>
		<div class="bot-tabs" role="tablist" aria-label="頼みごとの例">
			{#each examples as ex, i (ex.image)}
				<button
					type="button"
					role="tab"
					aria-selected={i === selected}
					onclick={() => (selected = i)}
					>{#each ex.tab as part (part)}<span>{part}</span>{/each}</button
				>
			{/each}
		</div>
		<div
			role="tabpanel"
			class="grid items-center gap-6 rounded-3xl border border-(--pc-line) bg-card p-5 md:grid-cols-[1fr_260px] md:p-8"
		>
			<div class="flex min-w-0 flex-col gap-4" aria-live="polite">
				<p
					class="max-w-xl self-end rounded-3xl rounded-br-md bg-(--pc-dark) px-5 py-3 text-sm leading-relaxed font-bold text-white"
				>
					{example.ask}
				</p>
				<p class="font-bold">{example.answer}</p>
				<dl class="border-t-2 border-(--pc-orange)">
					{#each example.rows as [term, desc] (term)}
						<div
							class="grid gap-1 border-b border-(--pc-line) py-3 text-sm sm:grid-cols-[10em_1fr]"
						>
							<dt class="font-bold">{term}</dt>
							<dd>{desc}</dd>
						</div>
					{/each}
					<div
						class="bot-team grid gap-1 border-b border-(--pc-line) py-3 text-sm sm:grid-cols-[10em_1fr]"
					>
						<dt class="font-bold">みんなで使うと</dt>
						<dd>{example.team}</dd>
					</div>
				</dl>
			</div>
			<img src="/ai-bot/{example.image}.webp" alt="" class="mx-auto w-48 md:w-full" />
		</div>
		<p class="text-xs text-muted-foreground">
			※画面はイメージです。返ってくる内容は、頼み方によって変わります。
		</p>
	</section>

	<section
		id="bot-video"
		class="mt-8 grid scroll-mt-20 items-center gap-6 rounded-3xl bg-(--pc-dark) p-5 text-white md:grid-cols-[1.2fr_1fr] md:p-8"
		aria-labelledby="bot-video-title"
	>
		<!-- 動画はまだないので、再生ボタンの位置だけを示す -->
		<div class="grid grid-cols-[1.3fr_1fr] items-center overflow-hidden rounded-2xl bg-white/5">
			<div class="flex flex-col items-start gap-4 p-5">
				<p class="text-xl leading-snug font-black">はじめての<br />頼み方</p>
				<span
					class="flex size-14 items-center justify-center rounded-full bg-(--pc-orange) text-black"
					><PlayIcon class="size-6 fill-current" /></span
				>
				<p class="text-xs text-[#d6d6d6]">動画は準備中です</p>
			</div>
			<div class="self-stretch bg-white p-3">
				<img src="/ai-bot/revision.webp" alt="" class="h-full w-full object-contain" />
			</div>
		</div>
		<div>
			<h2 id="bot-video-title" class="text-2xl leading-snug font-black">
				60秒で、<br />頼み方がわかります。
			</h2>
			<ol class="mt-4 border-t border-white/25">
				{#each video as [time, label] (time)}
					<li class="flex gap-4 border-b border-white/25 py-3 text-sm">
						<span class="font-bold text-(--pc-orange)">{time}</span>{label}
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="bot-diff" aria-labelledby="bot-diff-title">
		<div class="bot-diff__head">
			<p>ここが違います</p>
			<h2 id="bot-diff-title" class="font-black">
				<span>個人で使うAIと、</span><span>何が違うの？</span>
			</h2>
		</div>
		<section class="mt-8 flex flex-col gap-4" aria-labelledby="bot-approval">
			<div class="grid items-center gap-4 md:grid-cols-[1fr_1.3fr_180px]">
				<div>
					<p class="pc-label">FOR TEAM</p>
					<h3 id="bot-approval" class="bot-sub">
						社員が頼み、<br />社長が承認する。
					</h3>
				</div>
				<p class="text-sm leading-loose">
					個人向けのAIは、ひとりで使うには便利です。けれど、社員がそれぞれ使い始めると、だれが何を任せているのか、会社からは見えません。ワンストップAIボットは、会社で契約して、みんなで使うAIです。
				</p>
				<img src="/ai-bot/approval.webp" alt="" class="mx-auto w-40 md:w-full" />
			</div>
			<div class="overflow-x-auto rounded-3xl border border-(--pc-line) bg-card">
				<table class="w-full min-w-[560px] text-left text-sm">
					<thead>
						<tr class="bg-(--pc-beige-dark)">
							<td class="p-4"></td>
							<th scope="col" class="p-4">個人向けのAI</th>
							<th scope="col" class="bg-(--pc-orange) p-4 text-black">ワンストップAIボット</th>
						</tr>
					</thead>
					<tbody>
						{#each compare as [term, a, b] (term)}
							<tr class="border-t border-(--pc-line)">
								<th scope="row" class="p-4">{term}</th>
								<td class="p-4">{a}</td>
								<td class="bg-(--pc-orange)/10 p-4 font-bold">{b}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<p class="text-xs text-muted-foreground">
				※個人向けのAIは、2026年12月時点の一般的な個人プランの内容です。
			</p>
		</section>

		<section class="mt-8 flex flex-col gap-4" aria-labelledby="bot-workspace">
			<div>
				<p class="pc-label">SECURITY</p>
				<h3 id="bot-workspace" class="bot-sub">
					<span>ほかの会社とは、</span><span>混ざりません。</span>
				</h3>
			</div>
			<ul class="grid gap-4 md:grid-cols-3">
				{#each points as [title, text] (title)}
					<li class="rounded-3xl border border-(--pc-line) bg-card p-5">
						<h3 class="font-black">{title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
					</li>
				{/each}
			</ul>
		</section>
	</section>

	<section class="mt-8 flex flex-col gap-4" aria-labelledby="bot-price">
		<div>
			<p class="pc-label">PRICE</p>
			<h2 id="bot-price" class="text-xl font-black">料金</h2>
		</div>
		<div class="flex flex-col gap-5 rounded-3xl bg-(--pc-beige-dark) p-5 md:p-8">
			<div class="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p class="font-black">2名で使うと、月額</p>
					<p class="font-black">
						<span class="text-6xl md:text-7xl">22,836</span> 円（税込）
					</p>
				</div>
				<p class="flex flex-wrap items-center gap-2 text-sm">
					<span class="rounded-xl bg-white px-4 py-3"
						>サーバー基本料<br /><b class="text-lg">16,280円</b></span
					>
					＋
					<span class="rounded-xl bg-white px-4 py-3"
						>利用料 2名分<br /><b class="text-lg">3,278円 × 2</b></span
					>
				</p>
			</div>
			<div class="overflow-x-auto rounded-2xl bg-white">
				<table class="w-full min-w-[520px] text-right text-sm">
					<thead>
						<tr>
							<th scope="col" class="p-3 text-left">利用人数</th>
							<th scope="col" class="p-3">専用サーバー基本料</th>
							<th scope="col" class="p-3">1名あたり</th>
							<th scope="col" class="p-3">合計の目安</th>
						</tr>
					</thead>
					<tbody>
						{#each prices as [people, base, each, total] (people)}
							<tr class="border-t border-(--pc-line)">
								<th scope="row" class="p-3 text-left">{people}</th>
								<td class="p-3">{base}</td>
								<td class="p-3">{each}</td>
								<td class="p-3 font-bold">{total}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<p class="text-xs">
				※金額はすべて月額・税込です。AIの利用が付属枠を超えた分は、実費を月末締め・翌月後払いでご請求します。
			</p>
		</div>
	</section>

	<section
		id="bot-steps"
		class="mt-8 flex scroll-mt-20 flex-col gap-4"
		aria-labelledby="bot-steps-title"
	>
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="pc-label">FLOW</p>
				<h2 id="bot-steps-title" class="text-xl font-black">
					<span>申し込みは、</span><span>3ステップ。</span>
				</h2>
			</div>
			<img src="/ai-bot/meeting.webp" alt="" class="w-28 md:w-36" />
		</div>
		<ol class="grid gap-4 md:grid-cols-3">
			{#each steps as [title, text], i (title)}
				<li class="rounded-3xl border border-(--pc-line) bg-card p-5">
					<p class="text-4xl font-black text-(--pc-orange)">{i + 1}</p>
					<h3 class="mt-2 font-black">{title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
				</li>
			{/each}
		</ol>
	</section>

	<section class="mt-8 flex flex-col gap-4" aria-labelledby="bot-faq">
		<div>
			<p class="pc-label">FAQ</p>
			<h2 id="bot-faq" class="text-xl font-black">よくある質問</h2>
		</div>
		<dl class="grid gap-4 md:grid-cols-2">
			{#each faq as [q, a] (q)}
				<div class="rounded-3xl border border-(--pc-line) bg-card p-5">
					<dt class="font-bold">{q}</dt>
					<dd class="mt-2 text-sm leading-relaxed text-muted-foreground">{a}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section class="bot-caution" aria-labelledby="bot-notes">
		<h2 id="bot-notes">ご注意</h2>
		<ul>
			<li>
				※AIの回答には、まちがいが含まれることがあります。金額や契約に関わる内容は、送る前にご自身でご確認ください。
			</li>
			<li>※税務や法律の判断はできません。判断が必要なときは、税理士や弁護士にご相談ください。</li>
			<li>
				※電話の応対はいたしません。会社にかかってくる電話の対応は、「秘書代行」をご利用ください。
			</li>
		</ul>
	</section>

	<section
		class="pc-slide--dark mt-8 grid items-center gap-4 rounded-[40px] border px-6 pt-8 text-white md:grid-cols-[1.4fr_1fr] md:px-12"
		style="background-color:#0c0c0c"
		aria-labelledby="bot-cta"
	>
		<div class="flex flex-col items-start gap-4 pb-4 md:pb-8">
			<p class="bot-cta-copy"><span>あなたの仕事に、</span><span>AIアシスタントを。</span></p>
			<h2 id="bot-cta" class="text-3xl leading-snug font-black">
				まずは、ひとつ<br />頼んでみてください。
			</h2>
			<a href="#bot-steps" class="pc-btn pc-btn--orange"
				>申し込む<ArrowRightIcon class="size-4" /></a
			>
			<p class="text-xs text-[#d6d6d6]">申し込みは、組織の管理者の方が行えます。</p>
		</div>
		<img src="/ai-bot/news.webp" alt="" class="mx-auto w-full max-w-64" />
	</section>
</PortalShell>

<style>
	/* 頼みごとの例: 下のパネルとつながるタブ */
	.bot-tabs {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 4px;
		margin-bottom: calc(-1rem - 1px);
		position: relative;
		z-index: 1;
	}
	.bot-tabs [role='tab'] {
		min-height: 56px;
		padding: 10px 6px;
		border: 1px solid #cecece;
		border-radius: 16px 16px 0 0;
		background: #f1eee7;
		color: #666;
		font-size: 12px;
		font-weight: 700;
		line-height: 1.4;
		cursor: pointer;
	}
	.bot-tabs [role='tab']:hover {
		color: #000;
		background: #fff3e4;
	}
	.bot-tabs [role='tab'][aria-selected='true'] {
		background: #fff;
		color: #000;
		border-bottom-color: #fff;
		border-top: 4px solid #eb821c;
	}
	.bot-tabs [role='tab'] span {
		display: inline-block;
	}
	.bot-tabs [role='tab']:focus-visible {
		outline: 2px solid #231815;
		outline-offset: -4px;
	}
	.bot-tabs + :global([role='tabpanel']) {
		border-top-left-radius: 0;
		border-top-right-radius: 0;
	}
	@media (min-width: 768px) {
		.bot-tabs [role='tab'] {
			font-size: 15px;
		}
	}

	/* 各セクションの見出し（大きめにそろえる） */
	:global(.portal-c #main section h2) {
		font-size: 26px;
		line-height: 1.5;
	}
	@media (min-width: 768px) {
		:global(.portal-c #main section h2) {
			font-size: 34px;
		}
	}

	/* 見出しは読点の切れ目で折り返す */
	:global(.portal-c h2 > span) {
		display: inline-block;
	}
	/* 「何が違うの？」: 比較と安全性を、色の面でひとまとめにする */
	.bot-diff {
		margin-top: 2rem;
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
		padding: 2.5rem 1rem;
		border: 2px solid #eb821c;
		border-radius: 32px;
		background: #fdebd3;
	}
	.bot-diff__head {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		text-align: center;
	}
	.bot-diff__head p {
		padding: 4px 18px;
		border-radius: 99px;
		background: #231815;
		color: #fff;
		font-size: 13px;
		font-weight: 700;
	}
	.bot-diff > section {
		margin-top: 0;
	}
	.bot-diff > section + section {
		border-top: 2px dashed #e3b27c;
		padding-top: 2.5rem;
	}
	:global(.portal-c #main .bot-diff h3.bot-sub) {
		font-size: 22px;
		font-weight: 900;
		line-height: 1.5;
	}
	.bot-sub > span {
		display: inline-block;
	}
	@media (min-width: 768px) {
		.bot-diff {
			padding: 3rem 2rem;
		}
		:global(.portal-c #main .bot-diff h3.bot-sub) {
			font-size: 28px;
		}
	}
	.bot-diff li h3 {
		font-size: 15px;
	}
	@media (max-width: 767px) {
		.bot-diff table {
			min-width: 0;
			table-layout: fixed;
			font-size: 12px;
			line-height: 1.6;
		}
		.bot-diff table thead td {
			width: 24%;
		}
		.bot-diff table th,
		.bot-diff table td {
			padding: 10px 8px;
			vertical-align: top;
		}
	}
	/* ご注意: よくある質問の下に、控えめな文章で */
	.bot-caution {
		color: #666;
		font-size: 12px;
		line-height: 1.9;
	}
	:global(.portal-c #main section.bot-caution h2) {
		font-size: 13px;
		font-weight: 700;
		margin-bottom: 4px;
	}
	.bot-caution li {
		padding-left: 1em;
		text-indent: -1em;
	}
	/* 先頭の見出し */
	.bot-hero-lead {
		display: block;
		font-size: 24px;
		line-height: 1.5;
	}
	.bot-hero-main {
		display: block;
		font-size: 44px;
		line-height: 1.35;
	}
	@media (min-width: 768px) {
		.bot-hero-lead {
			font-size: 32px;
		}
		.bot-hero-main {
			font-size: 64px;
		}
	}
	/* 下部バナーのコピー */
	.bot-cta-copy {
		color: #eb821c;
		font-size: 19px;
		font-weight: 900;
		line-height: 1.6;
	}
	.bot-cta-copy > span {
		display: inline-block;
	}
	@media (min-width: 768px) {
		.bot-cta-copy {
			font-size: 26px;
		}
	}
	/* 使えば使うほど: 上段は マスコット｜見出し｜説明文、下段は2つの枠を左右に並べる */
	.bot-together {
		margin-top: 2rem;
		display: grid;
		gap: 1.5rem;
		container: bot-together / inline-size;
	}
	.bot-together__lead {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 12px;
		font-size: 14px;
		line-height: 2;
	}
	.bot-together__lead img {
		width: 150px;
		align-self: center;
	}
	.bot-together__detail {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.bot-together__box {
		border: 1px solid #cecece;
		border-radius: 24px;
		padding: 20px 24px;
		background: #f1eee7;
	}
	.bot-together__box--on {
		border: 2px solid #eb821c;
		background: #fff;
	}
	.bot-together__box h3 {
		font-size: 16px;
		font-weight: 900;
		margin-bottom: 8px;
	}
	.bot-together__box li {
		display: flex;
		gap: 8px;
		font-size: 14px;
		line-height: 1.8;
		padding: 2px 0;
	}
	.bot-together__box li::before {
		content: '－';
		color: #888;
		font-weight: 700;
	}
	.bot-together__box--on li::before {
		content: '✓';
		color: #eb821c;
	}
	.bot-together__arrow {
		align-self: center;
		color: #eb821c;
		font-size: 20px;
		line-height: 1;
	}
	@container bot-together (min-width: 540px) {
		.bot-together__lead {
			display: grid;
			grid-template-columns: auto auto minmax(0, 1fr);
			grid-template-rows: auto auto;
			column-gap: clamp(12px, 3cqi, 32px);
			row-gap: 4px;
			align-content: center;
			align-items: center;
		}
		.bot-together__lead img {
			grid-column: 1;
			grid-row: 1 / span 2;
			width: clamp(96px, 16cqi, 160px);
		}
		.bot-together__lead > div {
			grid-column: 2;
			grid-row: 1 / span 2;
		}
		:global(.portal-c #main) .bot-together__lead h2,
		.bot-together__lead h2 {
			font-size: clamp(18px, 3.3cqi, 32px);
			line-height: 1.5;
		}
		.bot-together__lead h2 > span {
			display: block;
			white-space: nowrap;
		}
		.bot-together__lead > p {
			grid-column: 3;
		}
		.bot-together__lead > p:nth-of-type(1) {
			align-self: end;
		}
		.bot-together__lead > p:nth-of-type(2) {
			align-self: start;
		}
		.bot-together__detail {
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
			align-items: stretch;
		}
		.bot-together__box {
			padding: 20px 18px;
		}
		.bot-together__arrow {
			transform: rotate(-90deg);
		}
	}
	/* こう頼むと: 4行目「みんなで使うと」。白地で読めるよう、濃いめのオレンジ */
	.bot-team dt,
	.bot-team dd {
		color: #b85208;
		font-weight: 700;
	}
	/* 余白: セクション同士の間隔と、料金表の内側 */
	:global(.portal-c #main > section + section) {
		margin-top: 2.5rem;
	}
	:global(.portal-c #main section.flex-col) {
		gap: 1.5rem;
	}
	:global(.portal-c #main .bot-tabs) {
		margin-bottom: calc(-1.5rem - 1px);
	}
	:global(.portal-c #main .bot-diff) {
		gap: 3.5rem;
		padding: 3rem 1.25rem;
	}
	:global(.portal-c #main .bot-diff > section + section) {
		padding-top: 3.5rem;
	}
	:global(.portal-c #main section[aria-labelledby='bot-price'] .overflow-x-auto) {
		padding: 0.5rem 0.75rem;
	}
	:global(.portal-c #main section[aria-labelledby='bot-price'] th),
	:global(.portal-c #main section[aria-labelledby='bot-price'] td) {
		padding: 1.125rem 0.875rem;
	}
	@media (min-width: 768px) {
		:global(.portal-c #main > section + section) {
			margin-top: 4.5rem;
		}
		:global(.portal-c #main .bot-diff) {
			gap: 5rem;
			padding: 4.5rem 3rem;
		}
		:global(.portal-c #main .bot-diff > section + section) {
			padding-top: 5rem;
		}
		:global(.portal-c #main section[aria-labelledby='bot-price'] .overflow-x-auto) {
			padding: 1rem 2rem;
		}
		:global(.portal-c #main section[aria-labelledby='bot-price'] th),
		:global(.portal-c #main section[aria-labelledby='bot-price'] td) {
			padding: 1.5rem 1.25rem;
		}
	}
	/* 料金表の文字 */
	:global(.portal-c #main section[aria-labelledby='bot-price'] table th),
	:global(.portal-c #main section[aria-labelledby='bot-price'] table td) {
		font-size: 16px;
	}
	@media (min-width: 768px) {
		:global(.portal-c #main section[aria-labelledby='bot-price'] table th),
		:global(.portal-c #main section[aria-labelledby='bot-price'] table td) {
			font-size: 19px;
		}
		:global(.portal-c #main section[aria-labelledby='bot-price'] table thead th) {
			font-size: 16px;
		}
	}
	/* よくある質問の Q / A マーク */
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dt),
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dd) {
		display: grid;
		grid-template-columns: 32px minmax(0, 1fr);
		column-gap: 12px;
		align-items: start;
	}
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dt::before),
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dd::before) {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		margin-top: -4px;
		border-radius: 50%;
		font-size: 15px;
		font-weight: 900;
		line-height: 1;
	}
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dt::before) {
		content: 'Q';
		background: #b85208;
		color: #fff;
	}
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dd::before) {
		content: 'A';
		background: #231815;
		color: #fff;
		margin-top: -3px;
	}
	:global(.portal-c #main section[aria-labelledby='bot-faq'] dd) {
		margin-top: 16px;
	}
</style>
