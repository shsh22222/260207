// ─── Mock Data (fallback when no backend) ───────────────
export const MOCK_USER = { name: '田中 太郎', training_name: '次世代リーダー育成プログラム', training_start_date: '2025-01-15' };

export const MOCK_GOALS = [
  { id: 1, title: 'チームメンバーの意見を最後まで聞いてから自分の意見を述べる', category: 'コミュニケーション', frequency: '毎日', period: '8週間', progress: 78, streak: 5 },
  { id: 2, title: '週1回、部下と15分の1on1を実施する', category: 'マネジメント', frequency: '週1回', period: '12週間', streak: 4, progress: 83 },
  { id: 3, title: '会議の冒頭でゴールとアジェンダを共有する', category: 'リーダーシップ', frequency: '週3回', period: '8週間', streak: 3, progress: 65 },
];

export const MOCK_WEEKLY_DATA = [
  { week: '第1週', rate: 45 }, { week: '第2週', rate: 58 },
  { week: '第3週', rate: 62 }, { week: '第4週', rate: 70 },
  { week: '第5週', rate: 75 }, { week: '第6週', rate: 72 },
];

export const MOCK_GOAL_CHART = [
  { name: '傾聴', rate: 78, fill: '#3b82f6' },
  { name: '1on1', rate: 83, fill: '#10b981' },
  { name: 'アジェンダ', rate: 65, fill: '#f59e0b' },
];

export const NUDGE_MESSAGES = [
  '今日の会議で「傾聴」を意識してみましょう。相手の話を最後まで聞いてから発言する練習です。',
  '小さな一歩が大きな変化を生みます。今日も1つ、意識的に行動してみましょう。',
  '先週より3%達成率が上がっています！この調子で続けましょう。',
  '「完璧」でなくて大丈夫。意識できたこと自体が成長の証です。',
  '今週のテーマ：「問いかけ」を使ってメンバーの考えを引き出してみましょう。',
];

export const MOCK_FEEDBACKS = [
  { id: 1, from_name: '鈴木部長', created_at: '2025-02-24', message: '最近の会議での進行が格段に良くなっています。アジェンダの共有が習慣化されてきましたね。', likes: 2, replies: [{ from_name: '田中 太郎', message: 'ありがとうございます！意識して続けます。', created_at: '2025-02-24' }] },
  { id: 2, from_name: '山田トレーナー', created_at: '2025-02-20', message: '1on1の実施率が高いですね。部下の佐藤さんから「最近上司が話を聞いてくれるようになった」と聞きました。素晴らしい変化です！', likes: 3, replies: [] },
  { id: 3, from_name: '鈴木部長', created_at: '2025-02-15', message: '傾聴の姿勢が見えてきました。次のステップとして、相手の発言を要約してから自分の意見を述べる練習をしてみてください。', likes: 1, replies: [] },
];

export const MOCK_TIPS = [
  { id: 1, display_date: '2025-02-27', category: 'コミュニケーション', title: '傾聴の3ステップ', content: '①相手の目を見る ②相槌を打つ ③最後まで聞いてから要約する。この3つを意識するだけで、相手の「聞いてもらえた」という満足度が大きく変わります。' },
  { id: 2, display_date: '2025-02-26', category: 'リーダーシップ', title: '会議を変える30秒', content: '会議の最初の30秒で「今日のゴール」と「終了時間」を伝えるだけで、参加者の集中力と満足度が向上します。試してみましょう。' },
  { id: 3, display_date: '2025-02-25', category: 'マネジメント', title: '1on1を充実させるコツ', content: '1on1では「最近どう？」よりも「今週一番チャレンジングだったことは？」のような具体的な問いかけが効果的です。' },
  { id: 4, display_date: '2025-02-24', category: 'コミュニケーション', title: '「Yes, and」の技法', content: '相手の意見に対して「でも」ではなく「そうですね、さらに」と受け止めてから自分の意見を加えると、建設的な議論になります。' },
  { id: 5, display_date: '2025-02-23', category: 'リーダーシップ', title: 'ビジョンの言語化', content: 'チームの方向性を示すとき、抽象的な言葉より具体的なエピソードや数字を使うと、メンバーの共感と行動につながります。' },
  { id: 6, display_date: '2025-02-22', category: 'マネジメント', title: 'フィードバックのサンドイッチ法', content: '良い点→改善点→期待の順で伝えると、相手が前向きに受け取りやすくなります。ただし、形式的にならないよう誠実さが大切です。' },
];

export const MOCK_MEMOS = [
  { goal_id: 1, date: '2025-02-26', memo: '午後のプロジェクト会議で、山本さんの提案を最後まで聞いてからフィードバックした。結果的に良いアイデアが出た。', category: 'コミュニケーション' },
  { goal_id: 1, date: '2025-02-25', memo: '朝会で佐藤さんが報告中、途中で口を挟みそうになったが我慢できた。佐藤さんが最後まで話したら、自分が想定していたのとは違う重要な情報が出てきた。', category: 'コミュニケーション' },
  { goal_id: 2, date: '2025-02-24', memo: '佐藤さんとの1on1で、最近の悩みを聞けた。業務の優先度で困っていたので一緒に整理した。', category: 'マネジメント' },
  { goal_id: 3, date: '2025-02-26', memo: '週次定例でアジェンダを最初に共有。参加者から「分かりやすい」と言われた。', category: 'リーダーシップ' },
  { goal_id: 1, date: '2025-02-22', memo: 'クライアントとの打ち合わせで、相手の要望を最後まで聞いてから提案した。スムーズに合意できた。', category: 'コミュニケーション' },
  { goal_id: 3, date: '2025-02-21', memo: '急な会議でもホワイトボードにゴールを書いてから始めた。議論がブレなかった。', category: 'リーダーシップ' },
];

export const PRESET_TEMPLATES = {
  'リーダーシップ研修': [
    { title: '会議の冒頭でゴールとアジェンダを共有する', category: 'リーダーシップ', frequency: '週3回', period: '8週間' },
    { title: 'チームの成果を週1回、全体に共有する', category: 'リーダーシップ', frequency: '週1回', period: '8週間' },
    { title: '意思決定の理由をメンバーに説明する', category: 'リーダーシップ', frequency: '毎日', period: '8週間' },
  ],
  'コミュニケーション研修': [
    { title: '相手の話を最後まで聞いてから発言する', category: 'コミュニケーション', frequency: '毎日', period: '8週間' },
    { title: '会議後に議事録を共有する', category: 'コミュニケーション', frequency: '週3回', period: '4週間' },
    { title: 'メンバーに感謝を伝える', category: 'コミュニケーション', frequency: '毎日', period: '12週間' },
  ],
  'マネジメント研修': [
    { title: '部下と15分の1on1を実施する', category: 'マネジメント', frequency: '週1回', period: '12週間' },
    { title: 'タスクの優先順位をチームと共有する', category: 'マネジメント', frequency: '週3回', period: '8週間' },
    { title: '部下の強みを活かした業務アサインを行う', category: 'マネジメント', frequency: '週1回', period: '12週間' },
  ],
};

export const CATEGORIES = ['リーダーシップ', 'コミュニケーション', '問題解決', 'マネジメント', 'その他'];
export const FREQUENCIES = ['毎日', '週3回', '週1回'];
export const PERIODS = ['4週間', '8週間', '12週間'];
export const CHART_FILLS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
