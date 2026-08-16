const READING_TYPES = {
  adventure: {
    id: 'adventure', name: '冒険タイプ', emoji: '🗺️', tagline: 'ワクワクが止まらない、冒険好き',
    description: 'あなたは「次に何が起きる？」が気になって仕方ないタイプ。退屈な日常より、ドキドキする展開や未知の世界に惹かれます。最初の数ページで引き込まれる、テンポの良い物語がぴったり。',
    traits: ['アクション好き', '好奇心旺盛', '一気読み派'], color: '#FF6B4A',
    gradient: 'linear-gradient(135deg, #FF6B4A 0%, #FFB347 100%)',
    books: [
      { title: 'ハリー・ポッターと賢者の石', author: 'J.K.ローリング', reason: '魔法学校での冒険が、映画のようなワクワク感で読めます。', hook: '「自分もホグワーツに行きたい」と思える、世界一有名な入門書。' },
      { title: '君の名は。', author: '新海誠', reason: 'タイムスリップと青春の謎解き。映画より先に原作を読むのもおすすめ。', hook: '短めで読みやすく、ラストまで一気に引き込まれます。' },
      { title: 'ゴブレットの火', author: 'J.K.ローリング', reason: 'シリーズの中でも特にスリル満点。大会と陰謀が交差する。', hook: 'ハリポタが好きなら次はここ。冒険の醍醐味が倍増。' },
    ],
  },
  romance: {
    id: 'romance', name: 'ときめきタイプ', emoji: '💫', tagline: '心がふわっと動く、感情派',
    description: 'あなたは人の気持ちや関係性に敏感。キャラクターの恋愛や友情、家族の絆に心を動かされます。「読んで泣いた」「読んで笑った」——感情の揺れこそが読書の醍醐味。',
    traits: ['共感力が高い', 'キャラクター重視', '感動展開が好き'], color: '#FF6B9D',
    gradient: 'linear-gradient(135deg, #FF6B9D 0%, #C084FC 100%)',
    books: [
      { title: '君の膵臓をたべたい', author: '住野よる', reason: 'SNSでも話題の、切なくて温かい青春小説の定番。', hook: '「本ってこんなに感情を動かすんだ」と驚く人が多い一冊。' },
      { title: '秒速5センチメートル', author: '新海誠', reason: 'すれ違いの恋を描いた、切ない青春物語。', hook: '短編なので「本を読む」ハードルが低い。映画版もある。' },
      { title: 'また、同じ夢を見ていた', author: '住野よる', reason: '住野作品の中でも特に心に響く一冊。涙腺注意。', hook: '「本を読むのが苦手」な人でもはまる声が多い。' },
    ],
  },
  mystery: {
    id: 'mystery', name: 'ミステリータイプ', emoji: '🔍', tagline: '謎解きが好き、推理派',
    description: 'あなたは「なぜ？」「どうやって？」を考えるのが好き。伏線を追い、真相が明かされる瞬間の快感にやみつきになります。読みながら推理する楽しさがある作品がおすすめ。',
    traits: ['論理的', '集中力がある', 'どんでん返し好き'], color: '#4A6CF7',
    gradient: 'linear-gradient(135deg, #4A6CF7 0%, #7C3AED 100%)',
    books: [
      { title: '容疑者Xの献身', author: '東野圭吾', reason: '日本で最も読まれているミステリの入門書。', hook: 'ラストの衝撃がSNSでも話題。友達とネタバレ議論も楽しい。' },
      { title: 'ビブリア古書堂の事件簿', author: '三上延', reason: '古書と謎が絡む、読みやすい連作短編ミステリ。', hook: '1話完結なので、気軽に1話だけ読んでみられる。' },
      { title: '赤い指', author: '東野圭吾', reason: '加賀恭一郎シリーズの入門編。家族の秘密が明かされる。', hook: '短めで読みやすい東野作品。ミステリデビューに最適。' },
    ],
  },
  fantasy: {
    id: 'fantasy', name: 'ファンタジータイプ', emoji: '✨', tagline: '現実を離れて、別世界へ',
    description: 'あなたは想像力豊かで、現実の枠を超えた世界にワクワクします。魔法、異世界、不思議な設定——「ありえない」が「最高に面白い」に変わる物語が好き。',
    traits: ['想像力豊か', '世界観重視', '物語に没入したい'], color: '#A855F7',
    gradient: 'linear-gradient(135deg, #A855F7 0%, #EC4899 100%)',
    books: [
      { title: '魔女の宅急便', author: '角野栄子', reason: 'ジブリ映画の原作。優しくて不思議な世界観が魅力。', hook: '薄い本で読みやすい。映画を見た人は原作もぜひ。' },
      { title: '獣の奏者', author: '上橋菜穂子', reason: '人と幻獣の絆を描く、壮大なファンタジー。', hook: 'アニメ化もされた名作。世界に没頭できる。' },
      { title: 'ソードアート・オンライン', author: '川原礫', reason: 'ゲームと異世界の王道ラノベ。テンポが良い。', hook: 'アニメ好きならはまる。ライトノベル入門にも。' },
    ],
  },
  slice: {
    id: 'slice', name: '日常タイプ', emoji: '☕', tagline: '等身大の物語が好き',
    description: 'あなたは派手な展開より、リアルで共感できる日常の物語に惹かれます。「あるある」と思える場面や、等身大のキャラクターに自然と感情移入できます。',
    traits: ['リアル志向', '共感しやすい', '落ち着いて読める'], color: '#14B8A6',
    gradient: 'linear-gradient(135deg, #14B8A6 0%, #22D3EE 100%)',
    books: [
      { title: 'コンビニ人間', author: '村田沙耶香', reason: '話題の芥川賞作品。コンビニバイトの日常が深い。', hook: '薄くて読みやすい。SNSで「読んだ」って言える話題作。' },
      { title: '舟を編む', author: '三浦紫苑', reason: '辞書を作る人たちの、静かで温かい15年の物語。', hook: '急がない読書の楽しさがわかる。ドラマ化も。' },
      { title: '阪急電車', author: '有川浩', reason: '1駅分の短い物語が連なる、読みやすい連作集。', hook: '1話5分。通勤・通学の隙間時間にぴったり。' },
    ],
  },
  inspire: {
    id: 'inspire', name: 'やる気タイプ', emoji: '🔥', tagline: '読んだ後、前に進みたくなる',
    description: 'あなたは物語からエネルギーをもらうタイプ。困難を乗り越える人、夢を追う人、挑戦する人——そんな姿に刺激を受け、自分も一歩踏み出したくなります。',
    traits: ['前向き', '成長物語が好き', 'やる気が出る'], color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
    books: [
      { title: 'バカマン。', author: '食夢者（大場つねみ・小畑健）', reason: '漫画だが、夢に向かって走る青春の傑作。', hook: '「好きなことを仕事に」——読後感がすごい漫画入門。' },
      { title: '嫌われる勇気', author: '岸見一郎・古賀史健', reason: 'アドラー心理学を対話形式で。読みやすい自己啓発。', hook: '「本=難しい」というイメージを覆す一冊。' },
      { title: '火花', author: '又吉直樹', reason: 'お笑いコンビの青春と挫折。笑いと感動のバランス。', hook: 'ドラマ化された話題作。短くて読みやすい。' },
    ],
  },
  literary: {
    id: 'literary', name: '感性タイプ', emoji: '🎨', tagline: '言葉の美しさに惹かれる',
    description: 'あなたは文章そのものの美しさや、独特の世界観に心を掴まれます。ストーリーだけでなく、作者の感性や表現の巧みさを味わえる作品が好き。',
    traits: ['センスがある', '描写を楽しむ', '独特な世界観好き'], color: '#6366F1',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    books: [
      { title: '夜は短し歩けよ乙女', author: '森見登美彦', reason: '京都の夜を舞台にした、奇想天外で美しい物語。', hook: 'アニメ映画の原作。読むと京都に行きたくなる。' },
      { title: '羊をめぐる冒険', author: '村上春樹', reason: '村上作品の中でも読みやすい入門編。', hook: '「村上春樹って読んだことない」人の第一歩に。' },
      { title: '風の歌を聴け', author: '村上春樹', reason: '短編集で、村上の世界観を気軽に味わえる。', hook: '1篇15分。村上デビューに最適な短編集。' },
    ],
  },
  realist: {
    id: 'realist', name: 'リアルタイプ', emoji: '📱', tagline: '今の時代、今のリアルが好き',
    description: 'あなたは現代社会やリアルな人間関係に興味があります。SNS時代の悩み、仕事や恋のリアル、社会問題——「今」を描いた物語に共感できます。',
    traits: ['現実的', '社会に関心', '等身大の悩みに共感'], color: '#64748B',
    gradient: 'linear-gradient(135deg, #64748B 0%, #475569 100%)',
    books: [
      { title: '正欲', author: '朝井リョウ', reason: 'SNSと性の多様性を描いた、今の時代の話題作。', hook: '「今読むべき本」として話題。映画化も。' },
      { title: '流浪の月', author: '凪良ゆう', reason: '複雑な人間関係と愛を描いた、現代文学の話題作。', hook: '映画化で大ヒット。感情の機微がリアル。' },
      { title: 'カラーレス・タスキロリと世界の果て', author: '伊坂幸太郎', reason: '現代社会をユーモアたっぷりに描く伊坂作品。', hook: '読みやすくて面白い。伊坂デビューはここから。' },
    ],
  },
}

const TYPE_IDS = Object.keys(READING_TYPES)

const QUESTIONS = [
  { id: 1, text: 'よく見てしまう映画・ドラマのジャンルは？', options: [
    { label: 'アクション・冒険・SF', types: ['adventure', 'fantasy'] },
    { label: 'ラブストーリー・青春・ヒューマン', types: ['romance', 'slice'] },
    { label: 'サスペンス・ミステリ・犯罪', types: ['mystery', 'realist'] },
    { label: '感動・成長・感情系', types: ['inspire', 'literary'] },
  ]},
  { id: 2, text: 'SNSで思わずスクロール止めてしまうのは？', options: [
    { label: '冒険・旅・新しい経験の話', types: ['adventure', 'fantasy'] },
    { label: '恋愛・推し活・沼にハマった話', types: ['romance', 'realist'] },
    { label: '謎解き・考察・都市伝説スレ', types: ['mystery', 'literary'] },
    { label: '自分の気持ちに刺さる言葉・名言', types: ['inspire', 'slice'] },
  ]},
  { id: 3, text: 'ゲーム・アニメで好きなストーリータイプは？', options: [
    { label: '冒険・謎解き・ワクワク系', types: ['adventure', 'fantasy'] },
    { label: 'キャラの心情・人間関係・感動系', types: ['romance', 'slice'] },
    { label: '伏線・反転・真犯人系', types: ['mystery', 'realist'] },
    { label: '世界観・描写・芸術的系', types: ['literary', 'inspire'] },
  ]},
  { id: 4, text: '物語を選ぶときの優先順位は？', options: [
    { label: '面白さ・ドキドキ感・ページをめくる手が止まらない', types: ['adventure', 'mystery'] },
    { label: 'キャラクターに共感・涙が出る・心が温まる', types: ['romance', 'slice'] },
    { label: '世界観・表現・独特の雰囲気', types: ['literary', 'fantasy'] },
    { label: '読後の満足感・考えさせられる・成長できる', types: ['inspire', 'realist'] },
  ]},
  { id: 5, text: '「これ好き」と感じるのはどんなとき？', options: [
    { label: '未知のものに出会ったり、予想外の展開', types: ['adventure', 'fantasy'] },
    { label: 'キャラが頑張ったり、夢を追ったり、困難を乗り越える瞬間', types: ['inspire', 'slice'] },
    { label: 'どんでん返しや真相が明かされる瞬間', types: ['mystery', 'realist'] },
    { label: '美しい言葉や心にしみる表現', types: ['literary', 'romance'] },
  ]},
  { id: 6, text: 'コンテンツを楽しむペースは？', options: [
    { label: 'テンポ重視・一気見・一気読み派', types: ['adventure', 'mystery'] },
    { label: '毎日少しずつ・じっくり味わう派', types: ['romance', 'literary'] },
    { label: 'スキマ時間・隙間時間で小分けにしたい派', types: ['slice', 'realist'] },
    { label: '週末まとめて・長時間没頭したい派', types: ['fantasy', 'inspire'] },
  ]},
  { id: 7, text: '惹かれる世界観・舞台設定は？', options: [
    { label: '魔法・ファンタジー・異世界', types: ['fantasy', 'literary'] },
    { label: '日本の日常・今の時代・リアル', types: ['slice', 'realist'] },
    { label: 'ミステリアス・不思議・幻想的', types: ['mystery', 'literary'] },
    { label: '冒険・旅・新しい土地・大きな舞台', types: ['adventure', 'inspire'] },
  ]},
  { id: 8, text: '友達と「これ面白い！」と話題になるきっかけは？', options: [
    { label: 'ストーリーが面白い・目が離せない', types: ['adventure', 'mystery'] },
    { label: 'キャラが可愛い・推しができた・応援したくなる', types: ['romance', 'fantasy'] },
    { label: 'あるあるで共感・実は自分の話かも', types: ['slice', 'realist'] },
    { label: 'テーマが深い・考えさせられる・感動した', types: ['literary', 'inspire'] },
  ]},
  { id: 9, text: '本をあまり読まない理由に近いのは？', options: [
    { label: '時間がない・長いのが苦手・忍耐力がない', types: ['slice', 'inspire'] },
    { label: 'つまらないのは嫌・何を読むべきかわからない', types: ['romance', 'adventure'] },
    { label: 'スマホやゲームの方が楽・動画の方が楽しい', types: ['realist', 'slice'] },
    { label: '難しい・眠くなる・イマイチ引き込まれない', types: ['mystery', 'fantasy'] },
  ]},
  { id: 10, text: '最後に——こんな作品があったら読んでみたい？', options: [
    { label: 'ページをめくる手が止まらない・徹夜確定', types: ['adventure', 'mystery'] },
    { label: '「あ、私のことだ」と思える・心が満たされる', types: ['slice', 'romance'] },
    { label: '読んだら世界観が変わった・人生が変わった', types: ['inspire', 'literary'] },
    { label: 'SNSで即シェア・推しが見つかる・友達に薦めたい', types: ['fantasy', 'realist'] },
  ]},
]

function calculateResult(answers) {
  const scores = Object.fromEntries(TYPE_IDS.map((id) => [id, 0]))
  answers.forEach((typeId) => { if (scores[typeId] !== undefined) scores[typeId] += 1 })
  const sorted = [...TYPE_IDS].sort((a, b) => scores[b] - scores[a])
  const topScore = scores[sorted[0]]
  const topTypes = sorted.filter((id) => scores[id] === topScore)
  const primaryId = topTypes[0]
  const secondaryId = topTypes.length > 1 ? topTypes[1] : sorted[1]
  return {
    primary: READING_TYPES[primaryId],
    secondary: scores[sorted[1]] > 0 ? READING_TYPES[secondaryId] : null,
    scores,
  }
}
