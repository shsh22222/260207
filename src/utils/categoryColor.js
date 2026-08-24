// ─── Category color helper ─────────────────────────────
export const categoryColor = (cat) => {
  switch (cat) {
    case 'リーダーシップ': return 'bg-blue-100 text-blue-700';
    case 'コミュニケーション': return 'bg-emerald-100 text-emerald-700';
    case '問題解決': return 'bg-purple-100 text-purple-700';
    case 'マネジメント': return 'bg-amber-100 text-amber-700';
    default: return 'bg-slate-100 text-slate-700';
  }
};
