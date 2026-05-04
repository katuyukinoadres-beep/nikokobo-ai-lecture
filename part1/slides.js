/* =========================================================================
   Slide data + render — AI-Agent 導入講座 1
   ========================================================================= */

const SLIDES = [
  // ===== Section 0: Opening =====
  {
    tpl: 'cover', no: '01', label: 'TITLE', accent: 'accent', ghost: '01',
    kicker: 'NIKOKOBO LECTURE — PART 1 OF 2',
    hero: '今度こそ挫折しない、<br>非エンジニアのための<span class="accent">AIエージェント</span>構築講座',
    subhero: '説明編 — なぜ今、Claude Code × VS Code なのか',
    lead: 'ChatGPTから一歩先へ。<br>日本語で頼むだけで、AIがあなたのPCを動かす世界。',
    author: 'NiKoKobo（ニコ工房）',
  },
  {
    tpl: 'compare', no: '02', label: 'BEFORE / AFTER', accent: 'positive',
    kicker: 'WHY THIS LECTURE',
    heading: 'あなたの理解が、<span class="positive">こう変わる</span>。',
    cols: [
      { variant: 'mute', label: 'BEFORE', title: '今のあなた', items: [
        'ChatGPTは毎日使っている',
        '「AIエージェント」という言葉は聞く',
        'でも何が違うのかピンと来ていない',
        'なぜ今やるべきかも腹落ちしていない',
      ]},
      { variant: 'positive', label: 'AFTER', title: '受講後のあなた', items: [
        'AIチャットとAIエージェントの違いを説明できる',
        'なぜ「今」始めるべきかを3つの環境変化で語れる',
        'Claude Code × VS Code を選ぶ合理的な理由がわかる',
        '「指示する力」が一番のスキルだと腹落ちしている',
      ]},
    ],
  },
  {
    tpl: 'agenda', no: '03', label: 'HOW TO READ', accent: 'accent',
    kicker: 'HOW TO USE',
    heading: '全72枚 / 30〜45分 / <span class="accent">12セクション</span>。',
    lead: 'PCは開かなくてOK。今日は「なぜ今やるべきか」を腹落ちさせる回。',
    cards: [
      { num: 'STRUCTURE', title: '構成', body: '12セクション・全72枚で<br>説明編を完結させる。' },
      { num: 'DURATION', title: '想定時間', body: '通読30〜45分。<br>質疑込みで60分まで対応。' },
      { num: 'NEXT', title: '次のステップ', body: '「ハンズオン編」（別資料）で<br>PCを開いて実演。' },
    ],
  },
  {
    tpl: 'agenda-list', no: '04', label: 'AGENDA', accent: 'accent',
    kicker: 'AGENDA',
    heading: '今日話すこと。',
    bullets: [
      '§1 あなたの1日を振り返る（4枚）',
      '§2 もし日本語で頼むだけで片付くなら（4枚）',
      '§3 なぜ「今」なのか — 3つの環境変化（10枚）',
      '§4 AIチャット vs AIエージェント（6枚）',
      '§5 今、AIで自動化できる選択肢（5枚）',
      '§6 なぜ「あえてターミナル」なのか（8枚）',
      '§7 Claude Code を選ぶ3つの理由（8枚）',
      '§8 どの画面で使うか — VS Code が答え（7枚）',
      '§9 料金プランの選び方（4枚）',
      '§10 接し方の心得 — 7原則ダイジェスト（9枚）',
      '§11 まとめと次のステップ（4枚）',
      '§12 質疑応答（1枚）',
    ],
  },

  // ===== Section 1 =====
  {
    tpl: 'section', no: '05', label: 'SECTION 1', chapter: '01', accent: 'accent', ghost: '01',
    kicker: 'SECTION 1',
    heading: 'あなたの1日を、<br><span class="accent">振り返って</span>みてください。',
    lead: '毎日少しずつ時間を食っている、あの作業の話から始めます。',
  },
  {
    tpl: 'list', no: '06', label: 'DAILY DRAIN', accent: 'warn', listType: 'ul',
    kicker: 'A FAMILIAR DAY',
    heading: 'あなたの1日に、<span class="warn">こんな作業</span>はないだろうか。',
    bullets: [
      'ダウンロードフォルダが散らかっているのを「いつか整理しよう」で放置',
      'カレンダーに予定を入れるのに、毎回アプリを開いて日付選んで時間入れて…',
      'Excelのデータを毎月同じ手順で集計',
      '会議のあとに議事録を書くのが面倒で後回し',
      'メール返信の文面を考えるのに、思った以上に時間がかかる',
    ],
  },
  {
    tpl: 'compare', no: '07', label: 'TWO KINDS OF WORK', accent: 'positive',
    kicker: 'TWO KINDS OF WORK',
    heading: 'あなたの<span class="positive">本当の価値</span>はどっち？',
    cols: [
      { variant: 'positive', label: '頭を使う仕事', title: '価値の源泉', items: [
        '戦略を考える',
        '重要な意思決定',
        '創造的な企画',
        '人と対話する',
      ]},
      { variant: 'mute', label: '手を動かすだけ', title: 'AIに任せられる', items: [
        'フォルダを整理する',
        '同じ作業を繰り返す',
        '形式を整える',
        'データを転記する',
      ]},
    ],
    footerNote: '後者は<span class="positive">AIに任せられる</span>。',
  },
  {
    tpl: 'stat', no: '08', label: 'THE COST', accent: 'accent',
    kicker: 'TIME LOST PER YEAR',
    statNum: '180h',
    captionEn: 'hours per year, doing the same hand-work',
    lead: '1日30分 × 365日。<br>1ヶ月分の労働時間が、毎年消えている。',
  },

  // ===== Section 2 =====
  {
    tpl: 'section', no: '09', label: 'SECTION 2', chapter: '02', accent: 'accent', ghost: '02',
    kicker: 'SECTION 2',
    heading: 'もし全部「<span class="accent">日本語で頼むだけ</span>」で<br>片付いたら？',
    lead: 'それが、AIエージェント。',
  },
  {
    tpl: 'chat', no: '10', label: 'WHAT IF', accent: 'accent',
    kicker: 'WHAT IF YOU COULD JUST ASK',
    heading: 'もし全部、<span class="accent">日本語で頼むだけ</span>で片付いたら？',
    bubbles: [
      { dir: 'in', text: 'ダウンロードフォルダ整理して' },
      { dir: 'in', text: '来週火曜14時に歯医者をカレンダーに入れて' },
      { dir: 'in', text: '先月の売上をExcelで集計してグラフ作って' },
      { dir: 'in', text: '録音から議事録作って' },
      { dir: 'in', text: 'このメールを丁寧にお断りで返信して' },
    ],
    footerAccent: { text: 'それが、<span class="positive">AIエージェント</span>。', variant: 'positive' },
    compact: true,
  },
  {
    tpl: 'table', no: '11', label: 'BEFORE / AFTER', accent: 'positive',
    kicker: 'WHAT CHANGES',
    heading: '5つの「面倒」が、<span class="positive">5つの「一言」</span>になる。',
    headers: ['業務', 'Before（今）', 'After（AIエージェント導入後）'],
    rows: [
      ['ファイル整理', '「いつかやろう」で放置', { c: '「整理して」の一言で完了', cls: 'text-positive' }],
      ['カレンダー登録', 'アプリを開く→日付選択→時間入力→保存', { c: '「来週火曜14時に歯医者」で完了', cls: 'text-positive' }],
      ['データ集計', 'Excel開いてコピペして関数入れて…', { c: '「先月の売上を集計して」で完了', cls: 'text-positive' }],
      ['議事録', '会議中にメモ→あとで整形→共有', { c: '「録音から議事録作って」で完了', cls: 'text-positive' }],
      ['メール返信', '文面を考える→敬語チェック→送信', { c: '「丁寧にお断りして」で下書き完成', cls: 'text-positive' }],
    ],
  },
  {
    tpl: 'quote', no: '12', label: "IT'S REAL", accent: 'accent',
    kicker: 'ALREADY POSSIBLE',
    quote: '大げさに聞こえるかもしれないが、<br>これは全て<span class="accent">今日の技術</span>で実現できること。',
    attribution: 'Note記事 #18「第1回」より',
  },

  // ===== Section 3 =====
  {
    tpl: 'section', no: '13', label: 'SECTION 3', chapter: '03', accent: 'warn', ghost: '03',
    kicker: 'SECTION 3',
    heading: 'なぜ「<span class="warn">今</span>」なのか。',
    lead: '3つの外部環境変化が、同時に起きている。',
  },
  {
    tpl: 'list', no: '14', label: 'THREE SHIFTS', accent: 'warn', listType: 'ol',
    kicker: 'THREE SHIFTS',
    heading: '3つの環境変化が、<span class="warn">同時</span>に起きている。',
    bullets: [
      '変化① AIは「聞くもの」から「やってもらうもの」へ',
      '変化② 「AIを使える人」と「使えない人」の差が開き始めている',
      '変化③ 「指示する力」が最強のスキルになる',
    ],
  },
  {
    tpl: 'compare', no: '15', label: 'SHIFT 1', accent: 'positive',
    kicker: 'SHIFT 1 — FROM ASKING TO DOING',
    heading: '「答えてくれるAI」から「<span class="positive">やってくれるAI</span>」へ。',
    cols: [
      { variant: 'mute', label: '2023年', title: 'ChatGPT登場', items: [
        '「AIに質問する」体験が広がった',
        '答えはくれる、でも作業はしない',
        '質問→回答の単発往復',
      ]},
      { variant: 'positive', label: '2026年', title: '答えるだけでなく、動く', items: [
        '質問に答えるだけでなく、実際に作業をしてくれる',
        'Computer Use、Claude Code、Routines が次々登場',
        '「AIに使わせる」時代が始まった',
      ]},
    ],
  },
  {
    tpl: 'quote', no: '16', label: 'NEXT STEP', accent: 'accent',
    kicker: 'TIME TO MOVE ON',
    quote: 'ChatGPTを使ったことがある人は、もう<span class="accent">次のステップ</span>に進む時期に来ている。',
    attribution: 'Note記事 #18「第1回」より',
  },
  {
    tpl: 'compare', no: '17', label: 'SHIFT 2', accent: 'warn',
    kicker: 'SHIFT 2 — THE GAP IS OPENING',
    heading: '2000年代の「PC格差」が、今<span class="warn">桁違いの速度</span>で再来している。',
    cols: [
      { variant: 'mute', label: '2000年代', title: 'PC格差', items: [
        'PCが使える人/使えない人の差',
        '何年もかけて広がった',
        '学べば追いつけた',
      ]},
      { variant: 'warn', label: '2026年〜', title: 'AIエージェント格差', items: [
        'AIエージェントが使える人/使えない人の差',
        '数ヶ月単位で広がる',
        '早く始めた人ほど勘どころが身につく',
      ]},
    ],
  },
  {
    tpl: 'quote', no: '18', label: 'CRAFT', accent: 'accent',
    kicker: 'ONLY THE PRACTITIONER KNOWS',
    quote: 'どう頼めばいい結果が返ってくるか、どんな作業を任せられるか。<br>この<span class="accent">勘どころ</span>は、使った人にしかわからない。',
    attribution: 'Note記事 #18「第1回」より',
  },
  {
    tpl: 'quote', no: '19', label: 'SHIFT 3', accent: 'positive',
    kicker: 'SHIFT 3 — THE NEW POWER SKILL',
    quote: 'これからの時代に一番価値が出るのは、自分が何をしたいかを<span class="positive">的確に言葉にできる力</span>。',
    attribution: 'Note記事 #18「第1回」より',
  },
  {
    tpl: 'list', no: '20', label: 'WHAT IS IT', accent: 'positive', listType: 'ol',
    kicker: 'BREAKING IT DOWN',
    heading: '「指示する力」 = <span class="positive">3つの言語化能力</span>。',
    bullets: [
      '<b>何を（What）</b> — 最終的に欲しいアウトプット',
      '<b>なぜ（Why）</b> — 何のため・どう使うのか（AIに文脈を与える）',
      '<b>どのように（How）</b> — 形式・トーン・制約条件',
    ],
    footerNote: 'プログラミングの知識とは全く別のスキル。',
  },
  {
    tpl: 'quote', no: '21', label: 'THE PUNCH LINE', accent: 'positive',
    kicker: 'THE PUNCHLINE',
    quote: '<span class="positive">非エンジニア</span>こそ、<br>AIエージェントの最高のユーザーになれる。',
    attribution: 'Note記事 #18「第1回」より',
  },
  {
    tpl: 'callout', no: '22', label: 'DOMAIN EXPERTS', accent: 'positive',
    kicker: 'WHY YOU',
    heading: 'あなたが持っているもの。',
    callout: { variant: 'positive', label: '業務の解像度', body: '日々の業務で「<span class="accent">何が面倒か</span>」「<span class="accent">どうなったら嬉しいか</span>」を具体的に考えている人ほど、AIエージェントを使いこなせる。<br>これは技術者には絶対に作れないアドバンテージ。' },
  },

  // ===== Section 4 =====
  {
    tpl: 'section', no: '23', label: 'SECTION 4', chapter: '04', accent: 'accent', ghost: '04',
    kicker: 'SECTION 4',
    heading: 'AIチャット vs <span class="accent">AIエージェント</span>。',
    lead: '「答えてくれる」と「やってくれる」の決定的な差。',
  },
  {
    tpl: 'compare', no: '24', label: 'ONE-LINER', accent: 'positive',
    kicker: 'THE DIFFERENCE IN ONE LINE',
    heading: '「答えてくれる」 vs 「<span class="positive">やってくれる</span>」。',
    cols: [
      { variant: 'mute', label: 'AIチャット', title: '答えてくれる', items: [
        '質問すると答えてくれる',
        'でも「やってくれる」わけではない',
        '例：「デスクトップを整理して」',
        '→「こうやって整理するといいですよ」（アドバイスだけ）',
      ]},
      { variant: 'positive', label: 'AIエージェント', title: 'やってくれる', items: [
        '質問に答えるだけでなく、実際に手を動かす',
        '例：「デスクトップを整理して」',
        '→ 本当にファイルを移動して整理してくれる',
        '結果：作業が完了する',
      ]},
    ],
  },
  {
    tpl: 'compare', no: '25', label: 'METAPHOR', accent: 'positive',
    kicker: 'METAPHOR',
    heading: '同じ「相談相手」でも、<span class="positive">こんなに違う</span>。',
    cols: [
      { variant: 'mute', label: 'AIチャット', title: '口だけの先輩', items: [
        '「こうしたらいいよ」と教えてくれる',
        'でも、手は動かさない',
        '結局あなたが自分でやることになる',
      ]},
      { variant: 'positive', label: 'AIエージェント', title: '隣に座った優秀な同僚', items: [
        '頼めば本当にやってくれる',
        '一手一手「こうします」と実況してくれる',
        'あなたは確認するだけ',
      ]},
    ],
  },
  {
    tpl: 'steps', no: '26', label: 'THE LOOP', accent: 'accent',
    kicker: 'THE ESSENCE',
    heading: 'AIエージェントの本質は<span class="accent">「判断 → 許可 → 実行」</span>の3ステップ。',
    steps: [
      { num: 'STEP 1', title: '判断', body: 'AIが「何をすべきか」を考える。<br>状況を読み取り、最適な手順を組み立てる。' },
      { num: 'STEP 2', title: '許可', body: '「これを実行していい？」と<br>人に確認する。' },
      { num: 'STEP 3', title: '実行', body: 'Yesの返事をもらってから<br>初めて動く。' },
    ],
    footerNote: 'この「人に確認する」が、ChatGPTにはない<span class="accent">安全装置</span>。',
  },
  {
    tpl: 'chat', no: '27', label: 'CHATGPT EXAMPLE', accent: 'warn',
    kicker: 'CHATGPT',
    heading: '答えはくれる。<span class="warn">でも、何も起きない</span>。',
    bubbles: [
      { dir: 'in', text: 'デスクトップを整理して' },
      { dir: 'out', text: '整理するには、まずファイルを種類別に分類することをお勧めします。次に…' },
      { dir: 'in', text: 'いや、そうじゃなくて、お前が整理して' },
      { dir: 'out', text: '申し訳ありません、私はあなたのPCにアクセスできません' },
    ],
    footerAccent: { text: '結局、<span class="warn">自分で動かなければならない</span>。', variant: 'warn' },
    compact: true,
  },
  {
    tpl: 'chat', no: '28', label: 'AGENT EXAMPLE', accent: 'positive',
    kicker: 'AI AGENT',
    heading: '答えるんじゃない。<span class="positive">本当に動く</span>。',
    bubbles: [
      { dir: 'in', text: '整理テストフォルダの中身を整理して' },
      { dir: 'out', text: 'Bashコマンドを実行しますか? <code>ls ~/Desktop/整理テスト</code>' },
      { dir: 'in', text: 'Yes' },
      { dir: 'out', text: 'PDFが3個、JPGが7個、XLSXが2個見つかりました。種類別フォルダを作って移動します' },
      { dir: 'out', text: '完了。Documents / Images / Spreadsheets フォルダに分類しました' },
    ],
    footerAccent: { text: '<span class="positive">数秒で本当に片付く</span>。', variant: 'positive' },
    compact: true,
  },

  // ===== Section 5 =====
  {
    tpl: 'section', no: '29', label: 'SECTION 5', chapter: '05', accent: 'accent', ghost: '05',
    kicker: 'SECTION 5',
    heading: '今、AIで自動化できる<span class="accent">選択肢</span>。',
    lead: 'たくさんある。だから「どれを選ぶか」が大事。',
  },
  {
    tpl: 'table', no: '30', label: 'THE LANDSCAPE', accent: 'accent',
    kicker: '2026 LANDSCAPE',
    heading: 'AIで作業を自動化する<span class="accent">主要ツール</span>。',
    headers: ['ツール', 'どんなもの'],
    rows: [
      [{ c: 'ChatGPT / Gemini', cls: 'text-fg' }, 'おなじみのAIチャット。質問すると答えてくれる'],
      [{ c: 'GPTs', cls: 'text-fg' }, '自分だけのChatGPTを作れる機能'],
      [{ c: 'Dify / n8n', cls: 'text-fg' }, '自動化のフローを画面上で組み立てるツール'],
      [{ c: 'Claude Cowork', cls: 'text-fg' }, 'Anthropic社のビジネス向け作業自動化サービス（2026年4月一般提供開始）'],
      [{ c: 'Claude Code', cls: 'text-accent' }, '同じくAnthropic社。ターミナルから使うAIエージェント。本講座で使用'],
      [{ c: 'OpenAI Codex CLI', cls: 'text-fg' }, 'OpenAI社が2026年4月発表。Claude Codeの直接ライバル。GPT-5.4ベース'],
    ],
  },
  {
    tpl: 'quote', no: '31', label: 'WHY CLAUDE CODE', accent: 'accent',
    kicker: 'THE CHOICE',
    quote: '「<span class="accent">学びながら進められる</span>」観点で<br>Claude Code を選んでいる。',
    attribution: '仕組みを理解できれば、Codex CLI への乗り換えも難しくない',
  },
  {
    tpl: 'compare', no: '32', label: 'CLAUDE VS CODEX', accent: 'positive',
    kicker: 'HEAD TO HEAD',
    heading: '同時期登場の<span class="positive">ライバル比較</span>。',
    cols: [
      { variant: 'warn', label: 'OPENAI CODEX CLI', title: 'スピード重視', items: [
        '速度とOSレベル操作に強い',
        '広い範囲を一気に触る作業向き',
        '一手一手の見える化は控えめ',
        'スピード重視の人向け',
      ]},
      { variant: 'positive', label: 'CLAUDE CODE', title: '学びながら進める', items: [
        'コード品質と「一手一手の見える化」に強い',
        '学びながら進める作業向き',
        '何が起きているか全部見える',
        '学習投資する人向け',
      ]},
    ],
  },
  {
    tpl: 'callout', no: '33', label: 'HOW TO CHOOSE', accent: 'positive',
    kicker: 'PRINCIPLE',
    heading: '「<span class="positive">学びになるか</span>」で選ぶ。',
    callout: { variant: 'positive', label: 'TOOL SELECTION', body: 'AIエージェントの世界はまだ始まったばかり。今選んだツールを一生使うわけではない。<br>だから「便利さ」より「<span class="accent">仕組みが見えて学べるか</span>」で選ぶと、次のツールへの移行も楽になる。' },
  },

  // ===== Section 6 =====
  {
    tpl: 'section', no: '34', label: 'SECTION 6', chapter: '06', accent: 'warn', ghost: '06',
    kicker: 'SECTION 6',
    heading: 'なぜ、あえて<span class="warn">「ターミナル」</span>なのか。',
    lead: '黒い画面に怯える前に、これを聞いてほしい。',
  },
  {
    tpl: 'callout', no: '35', label: 'WHAT IS TERMINAL', accent: 'positive',
    kicker: 'WHAT IS A TERMINAL',
    heading: 'ターミナル = <span class="positive">文字でやり取りする画面</span>。',
    callout: { variant: 'positive', label: 'PLAIN LANGUAGE', body: '普段アイコンをクリックしてPCを操作するのと同じことを、「文字」でやる方法。<br>やることは <span class="accent">日本語の文章を入力してEnterを押すだけ</span>。プログラミングとは全く違う。<br>LINEのトーク画面を、PCに対して開いていると思えばいい。' },
  },
  {
    tpl: 'quote', no: '36', label: 'LOCATION MATTERS', accent: 'accent',
    kicker: 'WHERE THE AI RUNS',
    quote: '同じAIでも、<span class="accent">どこで動くか</span>によって、<br>できることが全然違う。',
    attribution: 'Note記事 #18「第1回」より',
  },
  {
    tpl: 'callout', no: '37', label: 'LOCATION 1', accent: 'warn',
    kicker: 'LOCATION 1 — CLAUDE APP',
    heading: 'AIが動く場所：<span class="warn">Anthropicのサーバー上</span>。',
    callout: { variant: 'warn', label: '① CLAUDE APP（ブラウザ / デスクトップ）', body: 'イメージ：遠くのオフィスにいるアシスタントに電話で仕事を頼んでいる状態。<br>あなたのPCのファイルには触れない。「デスクトップを整理して」と頼んでも、何も起きない。<br>できること：文章作成、計算、コードの「見本」を作る（見せるだけで実行はしない）。' },
  },
  {
    tpl: 'callout', no: '38', label: 'LOCATION 2', accent: 'warn',
    kicker: 'LOCATION 2 — CLAUDE COWORK',
    heading: 'AIが動く場所：<span class="warn">あなたのPC上（用意された範囲内）</span>。',
    callout: { variant: 'warn', label: '② CLAUDE COWORK', body: 'イメージ：家に来てくれた便利屋さん。ただし持ってきた道具でできることだけ。<br>対応しているアプリ・サービスとの連携はできるが、「これ繋ぎたい」に対して「対応していません」と言われることがある。<br>中で何をしているかは見えない（結果だけ返ってくる）。' },
  },
  {
    tpl: 'callout', no: '39', label: 'LOCATION 3', accent: 'positive',
    kicker: 'LOCATION 3 — CLAUDE CODE',
    heading: 'AIが動く場所：<span class="positive">あなたのPC上（制限なし）</span>。',
    callout: { variant: 'positive', label: '③ CLAUDE CODE（VS CODE 拡張 / ターミナル） ← 本講座', body: 'イメージ：隣の席に座った超優秀なエンジニアが、あなたのPCを直接操作してくれる。<br>ファイルの移動、アプリのインストール、外部サービスとの連携、何でもできる。<br>しかも「今こういうコードを書きました」「次にこれを実行します」と、<span class="accent">一つひとつ何をしているか説明してくれる</span>。' },
  },
  {
    tpl: 'table', no: '40', label: 'COMPARISON', accent: 'accent', dense: true,
    kicker: 'SIDE BY SIDE',
    heading: '3つを横並びで見ると。',
    headers: ['観点', '① Claudeアプリ', '② Cowork', '③ Claude Code'],
    rows: [
      ['動く場所', 'クラウド', 'あなたのPC（限定的）', { c: 'あなたのPC（制限なし）', cls: 'text-accent' }],
      ['PCのファイル操作', { c: '× できない', cls: 'text-warn' }, '△ 用意された範囲', { c: '◎ 何でも', cls: 'text-positive' }],
      ['連携サービス', { c: '× できない', cls: 'text-warn' }, '○ 対応済みのみ', { c: '◎ 何でもつなげる', cls: 'text-positive' }],
      ['裏側が見える', { c: '見えない', cls: 'text-warn' }, { c: '見えない', cls: 'text-warn' }, { c: '◎ 全部見える', cls: 'text-positive' }],
      ['イメージ', '電話の向こうのアシスタント', '家に来た便利屋さん', { c: '隣の席のエンジニア', cls: 'text-accent' }],
    ],
  },
  {
    tpl: 'quote', no: '41', label: 'WHY VISIBLE', accent: 'positive',
    kicker: 'THE PUNCHLINE',
    quote: '「何が起きているか」が<span class="positive">全部見える</span>。<br>→ だから応用が利く。',
    attribution: '仕組みを理解した人は、Coworkへの指示もより的確になる',
  },

  // ===== Section 7 =====
  {
    tpl: 'section', no: '42', label: 'SECTION 7', chapter: '07', accent: 'positive', ghost: '07',
    kicker: 'SECTION 7',
    heading: 'Claude Code を選ぶ<span class="positive">3つの理由</span>。',
    lead: 'Coworkがダメなわけじゃない。学びの順序の話。',
  },
  {
    tpl: 'list', no: '43', label: 'THREE REASONS', accent: 'positive', listType: 'ol',
    kicker: 'THE THREE REASONS',
    heading: 'なぜ <span class="positive">Claude Code</span> なのか。',
    bullets: [
      '<b>理由1</b> — 作ったものが「自分の道具」として手元に残る',
      '<b>理由2</b> — 「対応していません」がない',
      '<b>理由3</b> — 「何が起きているか」が全部見える → だから応用が利く',
    ],
  },
  {
    tpl: 'compare', no: '44', label: 'REASON 1', accent: 'positive',
    kicker: 'REASON 1 — IT STAYS WITH YOU',
    heading: 'AIなしでも<span class="positive">明日から動き続ける</span>。',
    cols: [
      { variant: 'mute', label: 'COWORK', title: '毎回頼むスタイル', items: [
        '頼むたびに動いて結果を返す',
        '便利だが、AIがいないと何もできない',
        '月額料金を払い続ける必要',
      ]},
      { variant: 'positive', label: 'CLAUDE CODE', title: '道具そのものを作ってくれる', items: [
        '一度作ったプログラムは、明日からはAIなしで動く',
        'ダブルクリックするだけ',
        '月額料金も関係ない',
      ]},
    ],
  },
  {
    tpl: 'quote', no: '45', label: 'METAPHOR R1', accent: 'positive',
    kicker: 'METAPHOR',
    quote: 'Cowork = 毎回タクシーを呼ぶ生活。<br>Claude Code = 自転車を一台買ってもらう。<br><span class="positive">あとは自分で漕げる。</span>',
    attribution: 'Note記事 #18「第1回」より',
  },
  {
    tpl: 'compare', no: '46', label: 'REASON 2', accent: 'positive',
    kicker: 'REASON 2 — NO LIMITS',
    heading: '連携できる<span class="positive">範囲の差</span>。',
    cols: [
      { variant: 'mute', label: 'COWORK', title: '対応済みのみ', items: [
        'あらかじめ対応しているアプリ・サービスのみ連携可',
        '「LINEと繋げたい」「社内システムと繋げたい」→「対応していません」',
        '待つしかない',
      ]},
      { variant: 'positive', label: 'CLAUDE CODE', title: 'API があれば何でも', items: [
        'APIさえあれば何でもつなげられる',
        'Googleカレンダー、Slack、LINE、社内システム…',
        '「この2つを繋いで」と日本語で頼めば、AIがそのためのプログラムを書く',
      ]},
    ],
    footerNote: '<span class="positive">制限なし</span>。',
  },
  {
    tpl: 'chat', no: '47', label: 'REASON 3', accent: 'positive',
    kicker: 'REASON 3 — IT NARRATES',
    heading: '<span class="positive">一手一手を実況</span>してくれる。',
    bubbles: [
      { dir: 'out', text: 'まずフォルダの中身を確認します' },
      { dir: 'out', text: 'PDFファイルが8個見つかりました' },
      { dir: 'out', text: 'ドキュメントフォルダを作って移動します' },
      { dir: 'out', text: '完了しました。次の指示をどうぞ' },
    ],
    footerAccent: { text: 'だから途中で<span class="positive">「ちょっと待って」と方向修正できる</span>。', variant: 'positive' },
    compact: true,
  },
  {
    tpl: 'list', no: '48', label: 'RIPPLE EFFECT', accent: 'positive', listType: 'ul',
    kicker: 'RIPPLE EFFECT',
    heading: '「全部見える」がもたらす<span class="positive">3つの恩恵</span>。',
    bullets: [
      '「ちょっと待って、年月別にして」と途中で指示変更できる',
      '「なるほど、こうやって整理するんだ」と仕組みがわかる',
      '仕組みがわかるから、次は自分でもっと良い指示が出せるようになる',
    ],
    footerNote: 'これは Cowork を使うときにも効く。Claude Code で仕組みを理解した人は、Coworkへの指示もより的確になる。',
  },
  {
    tpl: 'quote', no: '49', label: 'NOT EITHER OR', accent: 'positive',
    kicker: 'NOT EITHER OR',
    quote: 'Cowork = Uber Eats で注文する。便利。すぐ届く。<br>Claude Code = 料理教室に行く。少し手間がかかる。<br><span class="positive">でも「料理ができる自分」になれる。</span>',
    attribution: '料理を覚えたら、Uber Eats の注文もメニュー選びがうまくなる',
  },

  // ===== Section 8 =====
  {
    tpl: 'section', no: '50', label: 'SECTION 8', chapter: '08', accent: 'accent', ghost: '08',
    kicker: 'SECTION 8',
    heading: 'どの画面で使うか — <span class="accent">VS Code が答え</span>。',
    lead: '最初に選んだ環境を、ずっと使い続けることになる。だからここで選んでおく。',
  },
  {
    tpl: 'list', no: '51', label: 'THREE OPTIONS', accent: 'accent', listType: 'ol',
    kicker: 'THREE OPTIONS',
    heading: 'ターミナル環境の<span class="accent">3択</span>。',
    bullets: [
      'OS標準のターミナル（Windows ターミナル / Mac Terminal.app）',
      'VS Code（Microsoft無料、世界一使われているエディタ）',
      'Claude Code デスクトップアプリ（Anthropic専用）',
    ],
  },
  {
    tpl: 'table', no: '52', label: 'COMPARISON', accent: 'accent', dense: true,
    kicker: 'SIDE BY SIDE',
    heading: '3つを<span class="accent">比べると</span>。',
    headers: ['観点', '① OS標準', '② VS Code', '③ デスクトップアプリ'],
    rows: [
      ['インストール', '不要', '必要（無料）', '必要（無料・Win は Git も）'],
      ['画面のシンプルさ', { c: '◎', cls: 'text-positive' }, '○', { c: '◎', cls: 'text-positive' }],
      ['ファイルの変化が見える', { c: '× 文字ログのみ', cls: 'text-warn' }, { c: '◎ ファイルツリーで瞬時', cls: 'text-positive' }, '△ クリック起動の編集ペインのみ'],
      ['将来の拡張性', '△', { c: '◎ 拡張機能60,000以上', cls: 'text-positive' }, '○ Claude Code機能のみ'],
      ['ネットの情報量', '○', { c: '◎ 最多', cls: 'text-positive' }, '△ まだ新しい'],
      ['AI乗り換え時の操作互換', '—', { c: '◎ Cursor / Copilot / Cline 等で活きる', cls: 'text-positive' }, { c: '× Claude Code専用', cls: 'text-warn' }],
      ['AI抜きの汎用エディタ用途', { c: '×', cls: 'text-warn' }, { c: '◎ Markdown / CSV / Git管理', cls: 'text-positive' }, { c: '×', cls: 'text-warn' }],
      ['解約後も使えるか', '—', { c: '◎ 一生モノのツール', cls: 'text-positive' }, { c: '× 役割を失う', cls: 'text-warn' }],
    ],
  },
  {
    tpl: 'quote', no: '53', label: 'THE PICK', accent: 'positive',
    kicker: 'THE PICK',
    quote: '世界の開発者の<span class="positive">約76%</span>が日常的に使う、<br>4年連続シェア1位のツール。',
    attribution: 'Stack Overflow Developer Survey 2025',
  },
  {
    tpl: 'list', no: '54', label: 'THREE BENEFITS', accent: 'positive', listType: 'ol',
    kicker: 'THREE BENEFITS',
    heading: 'VS Codeを選ぶ<span class="positive">3つの恩恵</span>。',
    bullets: [
      '「目で見てわかる」体験が段違い — ファイルツリーでリアルタイムに変化が見える',
      '「学んだ操作」が他のAIツールでも活きる — Cursor / Copilot / Cline 全部 VS Code 系',
      'AI抜きでも一生使える「無料の万能ノート」— Markdown / CSV / Git 管理に使える',
    ],
  },
  {
    tpl: 'table', no: '55', label: 'AI TOOLS ON VSCODE', accent: 'positive',
    kicker: 'ECOSYSTEM',
    heading: 'VS Code を覚えれば、<span class="positive">乗り換えても無駄にならない</span>。',
    headers: ['AIツール', 'VS Code との関係'],
    rows: [
      [{ c: 'Claude Code', cls: 'text-fg' }, { c: '✓ 公式拡張あり', cls: 'text-positive' }],
      [{ c: 'GitHub Copilot', cls: 'text-fg' }, { c: '✓ 公式拡張あり', cls: 'text-positive' }],
      [{ c: 'Cursor', cls: 'text-fg' }, { c: 'VS Code フォーク（操作系完全互換）', cls: 'text-positive' }],
      [{ c: 'Windsurf', cls: 'text-fg' }, { c: 'VS Code フォーク', cls: 'text-positive' }],
      [{ c: 'Cline / Continue', cls: 'text-fg' }, { c: '✓ 拡張機能として動く', cls: 'text-positive' }],
    ],
  },
  {
    tpl: 'callout', no: '56', label: 'NOT JUST FOR DEVS', accent: 'positive',
    kicker: 'A NOTE FOR NON-ENGINEERS',
    heading: 'VS Code は<span class="positive">「プログラマー向け」じゃない</span>。',
    callout: { variant: 'positive', label: '使う部分はたった2つ', body: '使うのは「<span class="accent">ターミナル部分</span>」と「<span class="accent">ファイルツリー</span>」だけ。<br>VS Code は機能がたくさん見えるが、最初に触るのは2つだけ。他は全て無視してOK。徐々に「これも便利だな」と気づく機能が増えていく — その<b>伸びしろの大きさ</b>が VS Code の強み。' },
  },

  // ===== Section 9 =====
  {
    tpl: 'section', no: '57', label: 'SECTION 9', chapter: '09', accent: 'warn', ghost: '09',
    kicker: 'SECTION 9',
    heading: '料金プランの<span class="warn">選び方</span>。',
    lead: '「まず Pro から」が答え。理由は3つ。',
  },
  {
    tpl: 'table', no: '58', label: 'PRICING', accent: 'accent',
    kicker: 'PRICING TABLE',
    heading: '6プラン<span class="accent">全体像</span>。',
    headers: ['プラン', '月額', 'Claude Code', '特徴'],
    rows: [
      ['Free', '$0', { c: '× 使えない', cls: 'text-warn' }, '—'],
      [{ c: 'Pro', cls: 'text-positive' }, { c: '$20', cls: 'text-positive' }, { c: '○ 使える', cls: 'text-positive' }, { c: '個人向け。本講座にちょうど良い', cls: 'text-positive' }],
      ['Max 5x', '$100', '◎', 'Pro の5倍。毎日がっつり使う人向け'],
      ['Max 20x', '$200', '◎', 'Pro の20倍。プロの開発者向け'],
      ['Team', '$30/人', '◎', 'チームで使う場合。管理機能付き'],
      ['Team Premium', '$150/人', '◎', '大企業・組織向け'],
    ],
  },
  {
    tpl: 'callout', no: '59', label: 'START WITH PRO', accent: 'positive',
    kicker: 'START HERE',
    heading: 'Pro $20 から始めるべき<span class="positive">3つの理由</span>。',
    callout: { variant: 'positive', label: 'WHY PRO FIRST', body: '<b>1)</b> $20なら「まず試す」のにちょうどいい金額。<br><b>2)</b> 本講座のハンズオン量なら Pro 枠内で十分収まる可能性が高い。<br><b>3)</b> 気に入らなければ翌月解約OK。気に入ったら Max へのアップグレードも簡単。' },
  },
  {
    tpl: 'compare', no: '60', label: 'USAGE METER', accent: 'positive',
    kicker: 'GOOD NEWS',
    heading: '2026年4月、Anthropicは料金の<span class="positive">数え方</span>を変更した。',
    cols: [
      { variant: 'mute', label: '以前', title: '時間も全部カウント', items: [
        '質問を送ったり結果を読んでいる時間も',
        '「使用量」にカウントされていた',
        '読むだけでも料金が減る',
      ]},
      { variant: 'positive', label: '現在', title: '推論時間だけカウント', items: [
        'AIが実際に処理・推論している時間だけカウント',
        '質問を考えている時間や結果を読んでいる時間はノーカウント',
        '「読んでいるだけの時間は無料」',
      ]},
    ],
    footerNote: 'Pro $20 の枠内で、<span class="positive">以前より長く使えるようになった</span>。',
  },

  // ===== Section 10 =====
  {
    tpl: 'section', no: '61', label: 'SECTION 10', chapter: '10', accent: 'positive', ghost: '10',
    kicker: 'SECTION 10',
    heading: 'AIエージェントと接する<br><span class="positive">7つの原則</span>。',
    lead: '道具を手に入れるのは半分。使いこなせるかは、接し方にかかっている。',
  },
  {
    tpl: 'list', no: '62', label: 'SEVEN PRINCIPLES', accent: 'positive', listType: 'ol',
    kicker: 'SEVEN PRINCIPLES',
    heading: '頼み方ひとつで、<span class="positive">結果が10倍変わる</span>。',
    bullets: [
      '妥協しない',
      '率直に、ダイレクトに、わかりやすく伝える',
      '「言葉に落とし込むスキル」を磨く',
      '対話を前提にする — 一発で完璧を狙わない',
      '文脈・背景をケチらない',
      '「わからない / できない」を言わせる関係を作る',
      '人間は指揮者、AIは実行者',
    ],
  },
  {
    tpl: 'callout', no: '63', label: 'PRINCIPLE 1', accent: 'positive',
    kicker: 'PRINCIPLE 1',
    heading: '①<span class="positive">妥協しない</span>。',
    callout: { variant: 'positive', label: 'STAY HIGH', body: 'AIは何度でも修正してくれる。疲れない、機嫌も悪くならない。「思っていたのと違う」と感じたら、遠慮なくやり直しを頼む。<br><b>自分の中の基準を下げない。AIに合わせるのではなく、<span class="accent">AIをこちらに合わせる</span>。</b>' },
  },
  {
    tpl: 'compare', no: '64', label: 'PRINCIPLE 2', accent: 'positive',
    kicker: 'PRINCIPLE 2',
    heading: '② AI相手に<span class="positive">忖度は不要</span>。',
    cols: [
      { variant: 'warn', label: 'NG', title: '曖昧な指示', items: [
        '「なんかいい感じにして」',
        '「適当にお願い」',
        '「ちょっとアレしといて」',
      ]},
      { variant: 'positive', label: 'OK', title: '具体的な指示', items: [
        '「3列の表にして、左から日付・相手・要件の順で並べて」',
        '「英語で200ワード、フォーマルなトーンで」',
        '「箇条書き5個、各40字以内で」',
      ]},
    ],
    footerNote: '曖昧な指示は、<span class="warn">曖昧な結果</span>しか生まない。',
  },
  {
    tpl: 'list', no: '65', label: 'PRINCIPLE 3', accent: 'positive', listType: 'ol',
    kicker: 'PRINCIPLE 3 — THE TOP SKILL',
    heading: '③ <span class="positive">「言葉に落とし込むスキル」</span>を磨く。',
    bullets: [
      '<b>何を（What）</b> — 最終的に欲しいアウトプット',
      '<b>なぜ（Why）</b> — 何のため・どう使うのか（AIに文脈を与える）',
      '<b>どのように（How）</b> — 形式・トーン・制約条件',
    ],
    footerNote: '使えば使うほど上手くなる。最初から完璧を狙わず、対話の中で精度を上げていく。',
  },
  {
    tpl: 'quote', no: '66', label: 'PRINCIPLE 4', accent: 'positive',
    kicker: 'PRINCIPLE 4 — DIALOGUE FIRST',
    quote: '④ 最初の50点 → 対話して80点 →<br>さらに対話して<span class="positive">95点</span>。',
    attribution: '完璧主義で指示を練り込むより、「ざっくり投げて反応を見る」方が学びも早い',
  },
  {
    tpl: 'compare', no: '67', label: 'PRINCIPLE 5', accent: 'positive',
    kicker: 'PRINCIPLE 5 — CONTEXT IS KING',
    heading: '⑤ AIは<span class="positive">空気を読まない</span>。だから先に伝える。',
    cols: [
      { variant: 'warn', label: 'NG', title: '丸投げ', items: [
        '「議事録作って」',
      ]},
      { variant: 'positive', label: 'OK', title: '文脈を渡す', items: [
        '「来週の営業会議用の議事録。30分・3人参加の定例。要点と宿題だけ、A4一枚で」',
      ]},
    ],
    footerNote: 'AIは「<span class="positive">何のために・誰に向けて・どう使うか</span>」を知ると別人になる。',
  },
  {
    tpl: 'callout', no: '68', label: 'PRINCIPLE 6', accent: 'warn',
    kicker: 'PRINCIPLE 6 — ANTI-HALLUCINATION',
    heading: '⑥ AIは圧をかけると、<span class="warn">無理やり答えを作る</span>。',
    callout: { variant: 'warn', label: 'HALLUCINATION', body: 'ハルシネーション = AIが事実でないことをそれっぽく言う現象。<br>「不明なら推測せず不明と言って」「自信がない箇所は正直に」と最初に伝える。<br>断言されても鵜呑みにせず、大事な情報は自分でも確認する癖をつける。' },
  },
  {
    tpl: 'quote', no: '69', label: 'PRINCIPLE 7', accent: 'positive',
    kicker: 'PRINCIPLE 7 — YOU ARE THE CONDUCTOR',
    quote: '⑦「AIが言ったから」は<span class="positive">責任の放棄</span>。<br>自分の頭で評価して採否を決める。',
    attribution: '慣れるほどAIに任せる範囲は広がるが、「任せる線引き」は常に自分で決める',
  },

  // ===== Section 11 =====
  {
    tpl: 'section', no: '70', label: 'SECTION 11', chapter: '11', accent: 'accent', ghost: '11',
    kicker: 'SECTION 11',
    heading: 'まとめと<span class="accent">次のステップ</span>。',
    lead: '説明編はここで終わり。次は「動かす」回。',
  },
  {
    tpl: 'list', no: '71', label: 'TAKEAWAYS', accent: 'accent', listType: 'ol',
    kicker: 'KEY TAKEAWAYS',
    heading: '今日、覚えて帰ってほしい<span class="accent">3つ</span>。',
    bullets: [
      'AIは「聞くもの」から「やってもらうもの」へ — 次のステップに進む時期',
      'Claude Code × VS Code を選ぶ理由は<b>「学びになる」</b>こと — 仕組みが見える',
      '一番のスキルは<b>「指示する力」</b> — 非エンジニアこそ最高のユーザー',
    ],
  },
  {
    tpl: 'closing-lecture', no: '72', label: 'NEXT STEP', accent: 'positive',
    kicker: 'NEXT',
    heading: '次は、PCを開いて<br><span class="positive">実際に動かす</span>回へ。',
    lead: '「AIエージェント構築講座 — ハンズオン編」<br>VS Code 拡張の5分セットアップ → PCの中身を読ませる → フォルダ自動整理 → 接し方7原則の実践',
    author: 'NiKoKobo（ニコ工房）',
    footerAccent: { text: 'ご清聴ありがとうございました。', variant: 'positive' },
  },

  // ===== Section 12 =====
  {
    tpl: 'closing-lecture', no: '73', label: 'Q & A', accent: 'accent',
    kicker: 'Q & A',
    heading: 'ご質問・ご意見を<br><span class="accent">お願いします</span>。',
    lead: 'お気軽にどうぞ。<br>NiKoKobo（ニコ工房）— 非エンジニアのインド駐在マネージャーが、本業を回すために半年かけて育てたAIエージェントの実戦記録を発信中。',
    author: 'NiKoKobo（ニコ工房）',
  },
];

/* =========================================================================
   Render helpers
   ========================================================================= */

const ASSET_WORDMARK = 'assets/nikokobo-wordmark-dark-cropped.png';

function chrome(spec) {
  const ghostHtml = spec.ghost ? `<div class="ghost-numeral">${spec.ghost}</div>` : '';
  return `
    <div class="brand-dot"><span class="brand-dot__glyph"></span><span class="brand-dot__label">NIKOKOBO</span></div>
    <div class="slide-meta"><span>${spec.no}</span><span class="sep">·</span><span>${spec.label}</span></div>
    ${ghostHtml}
    <div class="footer-rule"></div>
    <div class="footer-label">NIKOKOBO · 2026</div>
    <div class="brand-mark-br"><img src="${ASSET_WORDMARK}" alt=""></div>
  `;
}

function renderCell(c) {
  if (typeof c === 'string') return `<td>${c}</td>`;
  return `<td class="${c.cls || ''}">${c.c}</td>`;
}

const renderers = {
  cover(s) {
    return `
      <section class="slide slide--cover" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker || ''}</div>
          <div class="hero jp">${s.hero}</div>
          <div class="subhero jp">${s.subhero || ''}</div>
          <div class="lead jp">${s.lead || ''}</div>
        </div>
        <div class="author">${s.author || ''}</div>
      </section>`;
  },
  section(s) {
    return `
      <section class="slide slide--section" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="chapter-line">
            <div class="kicker">${s.kicker}</div>
            <div class="underline ${s.accent === 'positive' ? 'positive' : s.accent === 'warn' ? 'warn' : ''}"></div>
          </div>
          <div class="heading jp">${s.heading}</div>
          ${s.lead ? `<div class="lead jp">${s.lead}</div>` : ''}
        </div>
      </section>`;
  },
  agenda(s) {
    const cards = s.cards.map(c => `
      <div class="card">
        <div class="num">${c.num}</div>
        <div class="title jp">${c.title}</div>
        <div class="body jp">${c.body}</div>
      </div>`).join('');
    return `
      <section class="slide slide--agenda" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          ${s.lead ? `<div class="lead jp">${s.lead}</div>` : ''}
          <div class="cards">${cards}</div>
        </div>
      </section>`;
  },
  'agenda-list'(s) {
    const items = s.bullets.map(b => `<li class="jp">${b}</li>`).join('');
    return `
      <section class="slide slide--agenda" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          <ol class="bullets">${items}</ol>
        </div>
      </section>`;
  },
  list(s) {
    const tag = s.listType === 'ul' ? 'ul' : 'ol';
    const items = s.bullets.map(b => `<li class="jp">${b}</li>`).join('');
    return `
      <section class="slide slide--list" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          <${tag} class="bullets jp">${items}</${tag}>
          ${s.footerNote ? `<div class="footer-note jp">${s.footerNote}</div>` : ''}
        </div>
      </section>`;
  },
  compare(s) {
    const cols = s.cols.map(c => `
      <div class="col col--${c.variant}">
        <div class="col-label">${c.label}</div>
        ${c.title ? `<div class="col-title jp">${c.title}</div>` : ''}
        <ul class="col-list">${c.items.map(i => `<li class="jp">${i}</li>`).join('')}</ul>
      </div>`).join('');
    return `
      <section class="slide slide--compare" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          <div class="columns">${cols}</div>
          ${s.footerNote ? `<div class="footer-note jp">${s.footerNote}</div>` : ''}
        </div>
      </section>`;
  },
  chat(s) {
    const bubbles = s.bubbles.map(b => `
      <div class="chat-row chat-row--${b.dir}">
        <div class="chat-bubble ${b.dir === 'out' ? 'chat-bubble--accent' : ''} jp">${b.text}</div>
      </div>`).join('');
    const cls = s.compact ? 'compact' : '';
    return `
      <section class="slide slide--chat ${cls}" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          ${bubbles}
          ${s.footerAccent ? `<div class="footer-accent jp ${s.footerAccent.variant || ''}">${s.footerAccent.text}</div>` : ''}
        </div>
      </section>`;
  },
  table(s) {
    const head = `<tr>${s.headers.map(h => `<th>${h}</th>`).join('')}</tr>`;
    const body = s.rows.map(r => `<tr>${r.map(renderCell).join('')}</tr>`).join('');
    const dense = s.dense ? 'dense' : '';
    return `
      <section class="slide slide--table ${dense}" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          <table class="brand-table jp">
            <thead>${head}</thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      </section>`;
  },
  callout(s) {
    return `
      <section class="slide slide--callout" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          <div class="callout callout--${s.callout.variant} jp">
            <div class="kicker kicker--${s.callout.variant}">${s.callout.label}</div>
            <div class="body jp">${s.callout.body}</div>
          </div>
        </div>
      </section>`;
  },
  steps(s) {
    const steps = s.steps.map(st => `
      <div class="step">
        <div class="num">${st.num}</div>
        <div class="title jp">${st.title}</div>
        <div class="body jp">${st.body}</div>
      </div>`).join('');
    return `
      <section class="slide slide--steps" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          <div class="steps-grid">${steps}</div>
          ${s.footerNote ? `<div class="footer-note jp">${s.footerNote}</div>` : ''}
        </div>
      </section>`;
  },
  stat(s) {
    return `
      <section class="slide slide--stat" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="stat-wrap">
            <div class="glow"></div>
            <div class="stat-num">${s.statNum}</div>
          </div>
          ${s.captionEn ? `<div class="caption-en">${s.captionEn}</div>` : ''}
          ${s.lead ? `<div class="lead jp">${s.lead}</div>` : ''}
        </div>
      </section>`;
  },
  quote(s) {
    return `
      <section class="slide slide--quote" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="quote jp">${s.quote}</div>
          <div class="attribution jp">${s.attribution}</div>
        </div>
      </section>`;
  },
  'closing-lecture'(s) {
    return `
      <section class="slide slide--closing-lecture" data-mode="dark" data-accent="${s.accent}" data-screen-label="${s.no} ${s.label}">
        ${chrome(s)}
        <div class="stack">
          <div class="kicker">${s.kicker}</div>
          <div class="heading jp">${s.heading}</div>
          ${s.lead ? `<div class="lead jp">${s.lead}</div>` : ''}
        </div>
        ${s.author ? `<div class="author">${s.author}</div>` : ''}
        ${s.footerAccent ? `<div class="footer-accent ${s.footerAccent.variant || ''} jp">${s.footerAccent.text}</div>` : ''}
      </section>`;
  },
};

/* Render to stage */
(function () {
  const stage = document.getElementById('stage');
  for (const spec of SLIDES) {
    const renderer = renderers[spec.tpl];
    if (!renderer) { console.warn('No renderer for', spec.tpl); continue; }
    const wrap = document.createElement('div');
    wrap.innerHTML = renderer(spec).trim();
    stage.appendChild(wrap.firstElementChild);
  }
})();
