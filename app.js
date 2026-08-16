const main = document.getElementById('main')

let screen = 'welcome'
let answers = []
let quizIndex = 0
let isTransitioning = false

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function renderWelcome() {
  main.innerHTML = `
    <section class="welcome">
      <div class="welcome__badge">📚 10問・約2分</div>
      <h1 class="welcome__title">
        <span class="welcome__title-line">あなたの</span>
        <span class="welcome__title-accent">本タイプ</span>
        <span class="welcome__title-line">診断</span>
      </h1>
      <p class="welcome__lead">
        ふだん本を読まないあなたへ。<br>
        10の質問に答えるだけで、<br>
        あなたにぴったりの一冊が見つかります。
      </p>

      <div class="welcome__about">
        <h2 class="welcome__section-title">読書タイプ診断とは？</h2>
        <p class="welcome__about-text">
          性格ではなく、あなたが惹かれる物語の好みから読書タイプを分析。タイプに合わせておすすめの本を3冊ご紹介します。
        </p>
      </div>

      <div class="welcome__info">
        <h2 class="welcome__section-title">この診断でわかること</h2>
        <ul class="welcome__info-list" role="list">
          <li class="welcome__info-item">
            <span class="welcome__info-icon" aria-hidden="true">✨</span>
            <span class="welcome__info-text">8つの読書タイプ診断</span>
          </li>
          <li class="welcome__info-item">
            <span class="welcome__info-icon" aria-hidden="true">📖</span>
            <span class="welcome__info-text">タイプ別おすすめ本3選</span>
          </li>
          <li class="welcome__info-item">
            <span class="welcome__info-icon" aria-hidden="true">📱</span>
            <span class="welcome__info-text">スマホでサクッと診断</span>
          </li>
        </ul>
      </div>

      <div class="welcome__flow">
        <h2 class="welcome__section-title">診断の流れ</h2>
        <ol class="welcome__steps" role="list">
          <li class="welcome__step">
            <span class="welcome__step-num">1</span>
            <div class="welcome__step-body">
              <strong>質問に答える</strong>
              <span>全10問・約2分</span>
            </div>
          </li>
          <li class="welcome__step">
            <span class="welcome__step-num">2</span>
            <div class="welcome__step-body">
              <strong>読書タイプを診断</strong>
              <span>あなたの物語の好みを分析</span>
            </div>
          </li>
          <li class="welcome__step">
            <span class="welcome__step-num">3</span>
            <div class="welcome__step-body">
              <strong>本を紹介</strong>
              <span>ぴったりの作品を3冊ご紹介</span>
            </div>
          </li>
        </ol>
      </div>

      <div class="welcome__cta">
        <p class="welcome__cta-lead">あまり考えすぎず、直感で答えてみてください</p>
        <button type="button" class="btn btn--primary btn--hero welcome__start" id="start-btn">
          診断をはじめる
          <span class="btn__arrow" aria-hidden="true">→</span>
        </button>
        <p class="welcome__note">正解・不正解はありません。無料で利用できます。</p>
      </div>
    </section>
  `
  document.getElementById('start-btn').addEventListener('click', startQuiz)
}

function startQuiz() {
  screen = 'quiz'
  answers = []
  quizIndex = 0
  isTransitioning = false
  renderQuiz()
}

function renderProgress(current, total) {
  const percent = Math.round((current / total) * 100)
  return `
    <div class="progress" role="progressbar" aria-valuenow="${current}" aria-valuemin="1" aria-valuemax="${total}">
      <div class="progress__track"><div class="progress__fill" style="width:${percent}%"></div></div>
      <span class="progress__label">${percent}％</span>
    </div>
  `
}

function renderQuiz() {
  const q = QUESTIONS[quizIndex]
  const total = QUESTIONS.length
  const cardClass = isTransitioning ? 'quiz__card--out' : 'quiz__card--in'

  main.innerHTML = `
    <section class="quiz">
      ${renderProgress(quizIndex + 1, total)}
      <div class="quiz__counter" aria-live="polite">第${quizIndex + 1}問 / 全${total}問</div>
      <div class="quiz__card ${cardClass}">
        <h2 class="quiz__question">${q.text}</h2>
        <ul class="quiz__options" role="list">
          ${q.options.map((opt, idx) => `
            <li>
              <button type="button" class="quiz__option" data-idx="${idx}" style="animation-delay:${idx * 60}ms">
                <span class="quiz__option-label">${opt.label}</span>
                <span class="quiz__option-arrow" aria-hidden="true">›</span>
              </button>
            </li>
          `).join('')}
        </ul>
      </div>
    </section>
  `

  main.querySelectorAll('.quiz__option').forEach((btn) => {
    btn.addEventListener('click', () => selectOption(Number(btn.dataset.idx)))
  })
}

function selectOption(idx) {
  if (isTransitioning) return
  isTransitioning = true

  const option = QUESTIONS[quizIndex].options[idx]
  answers = answers.concat(option.types)

  const card = main.querySelector('.quiz__card')
  if (card) card.classList.replace('quiz__card--in', 'quiz__card--out')

  setTimeout(() => {
    if (quizIndex + 1 >= QUESTIONS.length) {
      renderResult(calculateResult(answers))
      scrollTop()
    } else {
      quizIndex += 1
      isTransitioning = false
      renderQuiz()
    }
  }, 350)
}

function renderResult(result) {
  screen = 'result'
  const { primary, scores } = result
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0)
  const sortedTypes = TYPE_IDS.sort((a, b) => scores[b] - scores[a])
  const scorePercentages = Object.fromEntries(
    sortedTypes.map((id) => [id, Math.round((scores[id] / totalScore) * 100)])
  )

  main.innerHTML = `
    <section class="result">
      <p class="result__label">診断結果</p>
      <div class="result__hero" style="--type-color:${primary.color};--type-gradient:${primary.gradient}">
        <span class="result__emoji" role="img" aria-label="${primary.name}">${primary.emoji}</span>
        <h2 class="result__type-name">${primary.name}</h2>
        <p class="result__tagline">${primary.tagline}</p>
      </div>
      <p class="result__description">${primary.description}</p>
      <div class="result__traits">
        ${primary.traits.map((t) => `<span class="result__trait" style="--type-color:${primary.color}">${t}</span>`).join('')}
      </div>
      
      <div class="result__scores">
        <h3 class="result__scores-title">読書タイプ分析</h3>
        <div class="result__score-bars">
          ${sortedTypes.map((id) => {
            const type = READING_TYPES[id]
            const percentage = scorePercentages[id]
            const isHighest = id === primary.id
            return `
              <div class="result__score-item" style="--type-color:${type.color}">
                <div class="result__score-header">
                  <span class="result__score-label">${type.emoji} ${type.name}</span>
                  <span class="result__score-percent">${percentage}%</span>
                </div>
                <div class="result__score-bar">
                  <div class="result__score-fill" style="width:${percentage}%;background:${type.color}"></div>
                </div>
              </div>
            `
          }).join('')}
        </div>
      </div>
      
      <div class="result__books">
        <h3 class="result__books-title"><span aria-hidden="true">📚</span> あなたへのおすすめ本</h3>
        <p class="result__books-lead">読書が苦手でも大丈夫。はじめの一冊はこちらから。</p>
        <ul class="result__book-list" role="list">
          ${primary.books.map((book, i) => `
            <li class="result__book-card" style="--type-color:${primary.color}">
              <div class="result__book-rank">0${i + 1}</div>
              <div class="result__book-body">
                <h4 class="result__book-title">${book.title}</h4>
                <p class="result__book-author">${book.author}</p>
                <p class="result__book-reason">${book.reason}</p>
                <p class="result__book-hook"><span class="result__book-hook-icon" aria-hidden="true">💡</span>${book.hook}</p>
              </div>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="result__actions">
        <button type="button" class="btn btn--secondary" id="share-btn">結果を共有する</button>
        <button type="button" class="btn btn--primary" id="retry-btn">もう一度診断する</button>
      </div>
    </section>
  `

  document.getElementById('retry-btn').addEventListener('click', () => {
    screen = 'welcome'
    scrollTop()
    renderWelcome()
  })

  document.getElementById('share-btn').addEventListener('click', () => {
    const topThree = sortedTypes.slice(0, 3).map((id) => `${READING_TYPES[id].emoji}${READING_TYPES[id].name}(${scorePercentages[id]}%)`).join('・')
    const text = `私の本タイプ診断結果は\n${topThree}\nでした！\n\n#本タイプ診断`
    if (navigator.share) {
      navigator.share({ title: '本タイプ診断結果', text, url: window.location.href }).catch(() => {})
    } else {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    }
  })
}

renderWelcome()
