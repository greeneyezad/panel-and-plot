// Horizon — the simulation engine.
// Deterministic Monte Carlo over a small, explainable factor model.
// No network, no dependencies: every run is a pure function of its inputs.

export const SCENARIOS = [
  {
    id: 'marriage',
    label: '婚姻',
    blurb: '誓言遇上壓力',
    verb: '仍是夫妻',
    base: 0.0026,
    honeymoon: 0.55,
    dipYear: 6.5,
    question: (a, b, years) => `${a} 和 ${b} ${years} 年後還會是夫妻嗎？`,
    factors: [
      { key: 'trust', label: '信任', hint: '他們需要證據才相信對方嗎？', weight: 1.1, start: 64 },
      { key: 'repair', label: '吵架後的修復', hint: '衝突多快能變回對話。', weight: 1.15, start: 58 },
      { key: 'direction', label: '共同方向', hint: '對未來五年有沒有一樣的畫面。', weight: 0.85, start: 60 },
      { key: 'affection', label: '溫度與親密', hint: '日常的小動作，不是大場面。', weight: 0.8, start: 62 },
      { key: 'support', label: '身邊的人', hint: '希望他們好的朋友與家人。', weight: 0.6, start: 55 },
      { key: 'money', label: '金錢壓力', hint: '負債、收入落差、手頭緊。', weight: -0.9, start: 45 },
      { key: 'load', label: '生活負荷', hint: '工時、照顧、健康、睡眠。', weight: -0.85, start: 55 },
      { key: 'time', label: '相處時間', hint: '真正醒著待在同一個房間的小時數。', weight: 0.7, start: 52 },
    ],
  },
  {
    id: 'dating',
    label: '交往',
    blurb: '還沒定下來的那些年',
    verb: '仍在一起',
    base: 0.0058,
    honeymoon: 0.72,
    dipYear: 0,
    question: (a, b, years) => `${a} 和 ${b} ${years} 年後還會在一起嗎？`,
    factors: [
      { key: 'trust', label: '信任', hint: '他們需要證據才相信對方嗎？', weight: 1.05, start: 62 },
      { key: 'repair', label: '吵架後的修復', hint: '衝突多快能變回對話。', weight: 1.0, start: 55 },
      { key: 'affection', label: '溫度與親密', hint: '日常的小動作，不是大場面。', weight: 0.95, start: 66 },
      { key: 'fun', label: '共同的樂趣', hint: '還會為同樣的事情笑嗎？', weight: 0.75, start: 64 },
      { key: 'direction', label: '共同方向', hint: '對接下來幾年有沒有類似的打算。', weight: 0.7, start: 48 },
      { key: 'distance', label: '距離與現實安排', hint: '幾公里、幾班車，還有誰去找誰。', weight: -0.8, start: 40 },
      { key: 'load', label: '生活負荷', hint: '工時、照顧、健康、睡眠。', weight: -0.7, start: 52 },
      { key: 'money', label: '金錢壓力', hint: '負債、收入落差、手頭緊。', weight: -0.55, start: 45 },
    ],
  },
  {
    id: 'friendship',
    label: '友誼',
    blurb: '慢慢走散的過程',
    verb: '仍是好友',
    base: 0.0034,
    honeymoon: 1,
    dipYear: 0,
    question: (a, b, years) => `${a} 和 ${b} ${years} 年後還會是好朋友嗎？`,
    factors: [
      { key: 'contact', label: '保持聯絡', hint: '誰先傳訊息，多久一次。', weight: 1.1, start: 55 },
      { key: 'history', label: '共同回憶', hint: '他們已經一起撐過多少事。', weight: 0.75, start: 70 },
      { key: 'reliability', label: '說到做到', hint: '真的需要的時候，人會出現。', weight: 0.9, start: 62 },
      { key: 'repair', label: '把話說開', hint: '真的吵過一次之後會怎樣。', weight: 0.85, start: 52 },
      { key: 'reciprocity', label: '雙向的付出', hint: '還是只有一個人在主動。', weight: 0.7, start: 58 },
      { key: 'stage', label: '人生階段對齊', hint: '是不是處在同樣的季節。', weight: 0.65, start: 50 },
      { key: 'distance', label: '距離與現實安排', hint: '幾公里、幾個時區、幾份班表。', weight: -0.7, start: 42 },
      { key: 'friction', label: '沒說出口的摩擦', hint: '兩個人都還沒提起的那件事。', weight: -0.8, start: 45 },
    ],
  },
  {
    id: 'family',
    label: '家庭',
    blurb: '血緣、歷史、界線',
    verb: '仍然親近',
    base: 0.0028,
    honeymoon: 1,
    dipYear: 0,
    question: (a, b, years) => `${a} 和 ${b} ${years} 年後還會親近嗎？`,
    factors: [
      { key: 'closeness', label: '親近感', hint: '他們實際上多常講話。', weight: 1.05, start: 58 },
      { key: 'respect', label: '尊重', hint: '有沒有把對方當一回事。', weight: 0.95, start: 62 },
      { key: 'history', label: '共同回憶', hint: '他們已經一起撐過多少事。', weight: 0.7, start: 70 },
      { key: 'boundaries', label: '清楚的界線', hint: '能不能說不，而不掀起戰爭。', weight: 0.8, start: 52 },
      { key: 'support', label: '中間的和事佬', hint: '兄弟姊妹、姻親、願意傳話的人。', weight: 0.6, start: 55 },
      { key: 'care', label: '照顧負擔', hint: '誰在照顧誰，代價是什麼。', weight: -0.75, start: 45 },
      { key: 'grievance', label: '舊的委屈', hint: '沒有人願意說出口的那件事。', weight: -0.95, start: 50 },
      { key: 'distance', label: '距離', hint: '幾公里，或者只是好幾年沒打。', weight: -0.65, start: 40 },
    ],
  },
  {
    id: 'business',
    label: '合夥',
    blurb: '兩個創辦人，一條現金跑道',
    verb: '還一起在做這件事',
    base: 0.011,
    honeymoon: 0.85,
    dipYear: 3.5,
    question: (a, b, years) => `${a} 和 ${b} ${years} 年後還會一起做這件事嗎？`,
    factors: [
      { key: 'demand', label: '市場需求', hint: '想要的人夠多、願意付錢嗎？', weight: 1.15, start: 58 },
      { key: 'team', label: '創辦人共識', hint: '同一個出口，同一種風險胃口。', weight: 1.1, start: 60 },
      { key: 'execution', label: '執行力', hint: '說要做的東西做得出來嗎？', weight: 0.95, start: 62 },
      { key: 'focus', label: '產品專注', hint: '同時做幾件事。', weight: 0.7, start: 50 },
      { key: 'network', label: '人脈', hint: '需要的時候有沒有人願意開門。', weight: 0.55, start: 52 },
      { key: 'cash', label: '現金壓力', hint: '跑道、燒錢速度、下一次發薪。', weight: -0.95, start: 55 },
      { key: 'competition', label: '競爭壓力', hint: '這個賽場有多擁擠。', weight: -0.7, start: 50 },
      { key: 'pressure', label: '個人壓力', hint: '睡不好、關係、健康。', weight: -0.7, start: 50 },
    ],
  },
];

export function getScenario(id) {
  return SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
}

/* ---------- deterministic randomness ---------- */

export function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussFactory(rng) {
  let spare = null;
  return function gauss() {
    if (spare !== null) {
      const s = spare;
      spare = null;
      return s;
    }
    let u = 0;
    let v = 0;
    while (u === 0) u = rng();
    v = rng();
    const mag = Math.sqrt(-2 * Math.log(u));
    spare = mag * Math.sin(2 * Math.PI * v);
    return mag * Math.cos(2 * Math.PI * v);
  };
}

const clamp = (n, lo, hi) => (n < lo ? lo : n > hi ? hi : n);

/* ---------- the model ---------- */

function timeMultiplier(year, scenario) {
  let m = 1;
  const honeymoon = scenario.honeymoon ?? 1;
  if (honeymoon !== 1) {
    if (year < 1) m *= honeymoon;
    else if (year < 2) m *= honeymoon + (1 - honeymoon) * (year - 1);
  }
  if (scenario.dipYear) m *= 1 + 0.45 * Math.exp(-Math.pow(year - scenario.dipYear, 2) / 3.5);
  if (year > 15) m *= 1 + Math.min(0.35, (year - 15) * 0.03);
  return m;
}

function pressureZ(values, factors) {
  let z = 0;
  for (let i = 0; i < factors.length; i++) {
    z += factors[i].weight * ((values[i] - 50) / 50);
  }
  return z;
}

/**
 * Run `trials` independent futures.
 * Each trial starts from the given dials, lets them drift year by year, and
 * rolls a monthly hazard of the situation ending.
 */
export function simulate({ scenario, values, years, trials = 6000, seed = 1 }) {
  const factors = scenario.factors;
  const M = Math.max(1, Math.round(years * 12));
  const deaths = new Float64Array(M + 1);
  const rng = mulberry32(seed >>> 0);
  const gauss = gaussFactory(rng);
  const v = new Float64Array(factors.length);
  let ended = 0;

  for (let t = 0; t < trials; t++) {
    for (let i = 0; i < factors.length; i++) v[i] = values[i];
    let alive = true;
    for (let y = 0; y < years && alive; y++) {
      if (y > 0) {
        for (let i = 0; i < factors.length; i++) {
          const next = v[i] + 0.22 * (values[i] - v[i]) + 7.5 * gauss();
          v[i] = clamp(next, 0, 100);
        }
      }
      const z = pressureZ(v, factors);
      for (let m = 0; m < 12; m++) {
        const month = y * 12 + m + 1;
        if (month > M) break;
        const h = Math.min(0.9, scenario.base * Math.exp(-0.45 * z) * timeMultiplier(y + m / 12, scenario));
        if (rng() < h) {
          deaths[month]++;
          ended++;
          alive = false;
          break;
        }
      }
    }
  }

  const survival = new Float64Array(M + 1);
  survival[0] = 1;
  let cumulative = 0;
  for (let m = 1; m <= M; m++) {
    cumulative += deaths[m];
    survival[m] = (trials - cumulative) / trials;
  }

  const endByYear = new Array(years + 1).fill(0);
  for (let m = 1; m <= M; m++) {
    endByYear[Math.min(years, Math.ceil(m / 12))] += deaths[m];
  }

  // median month at which the ending futures end
  let medianEndYear = null;
  if (ended > 0) {
    const half = ended / 2;
    let seen = 0;
    for (let m = 1; m <= M; m++) {
      seen += deaths[m];
      if (seen >= half) {
        medianEndYear = Math.round((m / 12) * 10) / 10;
        break;
      }
    }
  }

  let modeYear = null;
  let modeCount = 0;
  for (let y = 1; y <= years; y++) {
    if (endByYear[y] > modeCount) {
      modeCount = endByYear[y];
      modeYear = y;
    }
  }

  // the year where the surviving population shrinks fastest, relative to its size
  let riskYear = 1;
  let riskDrop = -1;
  for (let y = 1; y <= years; y++) {
    const before = survival[Math.max(0, (y - 1) * 12)];
    const after = survival[Math.min(M, y * 12)];
    const drop = before > 0 ? (before - after) / before : 0;
    if (drop > riskDrop) {
      riskDrop = drop;
      riskYear = y;
    }
  }

  const contributions = factors.map((f, i) => {
    const effect = f.weight * ((values[i] - 50) / 50);
    return {
      key: f.key,
      label: f.label,
      value: values[i],
      weight: f.weight,
      effect,
      risk: (Math.exp(-0.45 * effect) - 1) * 100,
    };
  });

  return {
    scenarioId: scenario.id,
    trials,
    years,
    months: M,
    survival,
    prob: survival[M],
    ended,
    endByYear,
    medianEndYear,
    modeYear,
    riskYear,
    riskDrop,
    contributions,
    seed,
  };
}

/**
 * What if one dial moved to its best (or worst) setting, everything else held?
 * Common random numbers, so the comparison is fair.
 */
export function computeLevers({ scenario, values, years, seed, baseProb, trials = 900 }) {
  const leverSeed = (seed ^ 0x5bf03635) >>> 0;
  const base = simulate({ scenario, values, years, trials, seed: leverSeed }).prob;
  // lever effects are estimated on a smaller sample, then applied to the
  // full-sample baseline so the numbers on screen add up
  const anchor = typeof baseProb === 'number' ? baseProb : base;
  const improvements = [];
  let vulnerability = null;

  scenario.factors.forEach((f, i) => {
    const goodHigh = f.weight > 0;
    const best = goodHigh ? 92 : 8;
    const worst = goodHigh ? 8 : 92;

    const upValues = values.slice();
    upValues[i] = best;
    const upProb = simulate({ scenario, values: upValues, years, trials, seed: leverSeed }).prob;

    const downValues = values.slice();
    downValues[i] = worst;
    const downProb = simulate({ scenario, values: downValues, years, trials, seed: leverSeed }).prob;

    const gain = upProb - base;
    const loss = base - downProb;

    if (gain > 0.012) {
      improvements.push({
        key: f.key,
        label: f.label,
        current: values[i],
        target: best,
        prob: clamp(anchor + gain, 0, 1),
        delta: gain,
      });
    }
    if (!vulnerability || loss > vulnerability.delta) {
      vulnerability = { key: f.key, label: f.label, current: values[i], target: worst, prob: clamp(anchor - loss, 0, 1), delta: loss };
    }
  });

  improvements.sort((a, b) => b.delta - a.delta);
  return { base: anchor, improvements: improvements.slice(0, 3), vulnerability };
}

/* ---------- narrative ---------- */

const NARRATIVE = {
  trust: {
    up: { h: '不再查手機', d: '{a} 和 {b} 不再互相查證，開始相信那個比較無聊的版本。' },
    down: { h: '一個沒被問第二次的問題', d: '有件小事始終沒解釋清楚，{b} 學會用沉默代替發問。' },
  },
  repair: {
    up: { h: '吵架變短了', d: '他們還是會吵，但從吵架到第一句玩笑的距離，一年比一年短。' },
    down: { h: '吵架比理由活得久', d: '分歧不再被解決，只是被存起來，一筆一筆記在沒說出口的帳上。' },
  },
  direction: {
    up: { h: '同一張地圖', d: '他們描述未來五年時，開始用同樣的名詞、同樣的順序。' },
    down: { h: '兩種未來，一個地址', d: '{a} 在規劃搬家，{b} 在規劃買房，兩個人都沒發現。' },
  },
  affection: {
    up: { h: '每天的小動作', d: '不用問就泡好的咖啡、廚房裡放在背上的手，安靜地累積。' },
    down: { h: '同住一個屋簷的室友', d: '體貼變成排班，溫度先從最普通的日子裡漏光。' },
  },
  support: {
    up: { h: '站在他們這邊的人', d: '會當面提醒 {a} 的朋友，和不用人叫就出現的家人。' },
    down: { h: '場邊的意見', d: '身邊的人開始記分，而兩個人都聽得見。' },
  },
  money: {
    up: { h: '錢的問題安靜下來', d: '手頭鬆了，爭執不再繞著同一個信封打轉。' },
    down: { h: '錢成了第三個人', d: '每段對話都繞回帳戶餘額，{b} 開始把收據藏起來。' },
  },
  load: {
    up: { h: '喘得過氣', d: '負擔鬆到他們重新想起，當初喜歡對方哪裡。' },
    down: { h: '吃掉一切的那一年', d: '工作和照顧把行事曆吞掉，剩下的只有流程。' },
  },
  time: {
    up: { h: '醒著待在同一個房間', d: '他們守住每週一個晚上，而且真的守住。' },
    down: { h: '兩份行程，一張床', d: '他們開始用訊息補進度。' },
  },
  fun: {
    up: { h: '還是覺得對方好笑', d: '那些只有他們懂的玩笑活下來了，這其實是大部分的工作。' },
    down: { h: '客氣而愉快', d: '笑聲先走，兩個人都說不出是哪一天。' },
  },
  distance: {
    up: { h: '距離變小了', d: '其中一個人搬過去，或交通變容易，現實安排不再佔上風。' },
    down: { h: '一個叫時區的第三者', d: '通話改了兩次時間，再一次，然後就沒有了。' },
  },
  contact: {
    up: { h: '總有人先傳訊息', d: '習慣撐住了：一段語音、一張拍壞的照片、一個一直在講的梗。' },
    down: { h: '群組安靜了', d: '幾週過去，然後是一則改了四次的生日快樂。' },
  },
  history: {
    up: { h: '記憶還在', d: '他們能用一句話叫出二十年前，然後兩個人都笑了。' },
    down: { h: '沒有新的故事可以加', d: '老故事越講越少，也沒有新的補上來。' },
  },
  reliability: {
    up: { h: '不用叫就出現', d: '事情真的需要人的時候，{a} 已經在車上了。' },
    down: { h: '一連串小小的缺席', d: '連續三次取消之後，{b} 學會不要期待。' },
  },
  reciprocity: {
    up: { h: '付出慢慢對等', d: '總是開車的那個人，開始被載。' },
    down: { h: '只有一邊在記帳', d: '{a} 開始注意，自己到底多常是主動的那一方。' },
  },
  stage: {
    up: { h: '同一個季節、同樣的速度', d: '孩子、搬家、職涯的階梯，近到可以互相對照。' },
    down: { h: '不同的速度', d: '一個人在看房子，另一個人還在想要住哪個城市。' },
  },
  friction: {
    up: { h: '那件事終於被說出口', d: '沒說出口的不滿先講得很糟，然後很誠實，然後活了下來。' },
    down: { h: '什麼都沒說，很有禮貌', d: '他們保持客氣，也慢慢不再告訴對方任何真話。' },
  },
  closeness: {
    up: { h: '固定、不趕時間的電話', d: '週日的電話變成慣例，沒有人需要特別安排。' },
    down: { h: '只剩訊息裡的溫度', d: '生日會被記得，其他都不會。' },
  },
  respect: {
    up: { h: '被認真對待', d: '{b} 的意見開始改變 {a} 的想法，而不只是心情。' },
    down: { h: '在餐桌上被消遣', d: '一句玩笑話落錯了地方，沒有人糾正。' },
  },
  boundaries: {
    up: { h: '乾淨的拒絕', d: '他們學會說不，而不必把它變成背叛。' },
    down: { h: '每個請求都是測試', d: '說不要付出一週的沉默，所以沒有人說。' },
  },
  care: {
    up: { h: '照顧的重量平均了', d: '預約、錢、壞消息被分掉，而不是被一個人吸收。' },
    down: { h: '照顧的重量落下來', d: '有人病了，實際的重量落在一個人身上。' },
  },
  grievance: {
    up: { h: '那件事被說出來', d: '舊的委屈講得很糟，然後被撐過去了。' },
    down: { h: '舊傷重新打開', d: '好幾年前的事在爭執裡被搬出來，房間的溫度就變了。' },
  },
  demand: {
    up: { h: '客戶持續上門', d: '產品不再需要解釋。' },
    down: { h: '一個沒什麼反應的市場', d: '簡報越修越緊，管道卻越來越薄。' },
  },
  team: {
    up: { h: '心裡是同一個結局', d: '創辦人想要同一個結尾，想要到足以撐過中段。' },
    down: { h: '兩家不同的公司', d: '一個想明年賣掉，一個想做十年，兩邊都還在招人。' },
  },
  execution: {
    up: { h: '承諾變成上線', d: '說週五要出的東西，週五真的出了。' },
    down: { h: '一疊善意堆成的待辦', d: '路線圖變成一座「差一點就上線」的博物館。' },
  },
  focus: {
    up: { h: '只做一件事，做好', d: '他們砍掉旁邊的專案，產品就變利了。' },
    down: { h: '四個半成品', d: '每個新點子都做到六成，然後跟其他點子搶注意力。' },
  },
  network: {
    up: { h: '一扇溫熱的門打開', d: '一次介紹變成那個本來拿不到的客戶或人選。' },
    down: { h: '只剩陌生開發', d: '每段對話都從零開始，而且得創辦人自己做。' },
  },
  cash: {
    up: { h: '發薪那個月安靜了', d: '餘額不再是每個月的懸崖，變成可以規劃的數字。' },
    down: { h: '發薪的那個月', d: '每個決定都從資產負債表開始，好點子被往後推。' },
  },
  competition: {
    up: { h: '場地變寬了', d: '他們拿到沒有強敵的一年，而且用得漂亮。' },
    down: { h: '擁擠的賽場', d: '一家拿了錢的對手開始壓價，成交週期跟著拉長。' },
  },
  pressure: {
    up: { h: '可以持續的節奏', d: '他們用一種不需要恢復的速度在做。' },
    down: { h: '睡不飽、耐性短', d: '一場健康驚嚇、一次家庭急事，或只是連續十一個月睡不好，開始吃掉判斷力。' },
  },
};

const LIFE_EVENTS = [
  { title: '搬家', body: '其中一個人為了工作換城市，所有日常安排一次歸零。' },
  { title: '換工作', body: '一份穩定收入消失，比較好的那份要六個月才到。' },
  { title: '健康警訊', body: '檢查結果出現令人害怕的東西，那一整年都繞著它重排。' },
  { title: '一筆意外之財', body: '沒預期的錢進來了，沒有人對它的用途有共識。' },
  { title: '家裡有人離開', body: '一場喪事讓大家暫時靠近，然後留下一個沒人知道怎麼填的形狀。' },
  { title: '長時間分開', body: '現實狀況讓他們大半年都待在不同地方。' },
];

function fill(text, names) {
  return text.replace(/\{a\}/g, names[0]).replace(/\{b\}/g, names[1]);
}

/**
 * Build the simulated timeline: a handful of beats drawn from the dials that
 * push hardest in each direction, plus a neutral turn in the road.
 */
export function buildTimeline({ scenario, names, values, years, result, seed, endLabel }) {
  const rng = mulberry32((seed ^ 0x9e3779b9) >>> 0);
  const ranked = scenario.factors.map((f, i) => ({
    f,
    value: values[i],
    effect: f.weight * ((values[i] - 50) / 50),
  }));
  const good = ranked.filter((r) => r.effect > 0.08).sort((x, y) => y.effect - x.effect);
  const bad = ranked.filter((r) => r.effect < -0.08).sort((x, y) => x.effect - y.effect);
  const beats = [];

  const pushFactor = (year, entry, phase) => {
    const dir = entry.effect >= 0 ? 'up' : 'down';
    const text = NARRATIVE[entry.f.key] && NARRATIVE[entry.f.key][dir];
    if (!text) return;
    beats.push({ year, phase, title: fill(text.h, names), body: fill(text.d, names) });
  };

  const marks = years <= 2 ? [1] : [1, Math.round(years * 0.34), Math.round(years * 0.66)];
  const unique = [...new Set(marks)].filter((y) => y >= 1 && y < years).sort((a, b) => a - b);

  // strongest helper, strongest drag, then the runners-up — never the same dial twice
  const order = [];
  for (let i = 0; i < Math.max(good.length, bad.length); i++) {
    if (good[i]) order.push(good[i]);
    if (bad[i]) order.push(bad[i]);
  }
  const seen = new Set();
  const sequence = order.filter((entry) => {
    if (seen.has(entry.f.key)) return false;
    seen.add(entry.f.key);
    return true;
  });

  unique.forEach((year, i) => {
    const entry = sequence[i];
    if (!entry) return;
    pushFactor(year, entry, i === 0 ? '最初幾年' : '中段');
  });

  if (years >= 4) {
    const event = LIFE_EVENTS[Math.floor(rng() * LIFE_EVENTS.length)];
    const net = ranked.reduce((sum, r) => sum + r.effect, 0);
    const tail = net >= 0
      ? '他們大致撐住了，因為兩個人之間那個普通的一週還在運作。'
      : '它落在一個本來就已經扛太多的地基上。';
    beats.push({ year: Math.round(years * 0.5), phase: '路上的一個轉彎', title: event.title, body: `${event.body} ${tail}` });
  }

  const pct = Math.round(result.prob * 100);
  const survivors = Math.round(result.prob * result.trials).toLocaleString('en-US');
  beats.push({
    year: years,
    phase: '終點線',
    title: `${pct}% ${scenario.verb}`,
    body: `在 ${result.trials.toLocaleString('en-US')} 種模擬未來裡，有 ${survivors} 種走到 ${endLabel}，${names[0]} 和 ${names[1]} ${scenario.verb}。最顛簸的一段是第 ${result.riskYear} 年。`,
  });

  beats.sort((a, b) => a.year - b.year);
  return beats;
}

/* ---------- verdict copy ---------- */

export function verdictFor(p) {
  if (p >= 0.85) return { label: '幾乎確定', tone: 'good', line: '以這些旋鈕來看，幾乎每一種模擬未來都讓他們繼續在一起。' };
  if (p >= 0.7) return { label: '很可能', tone: 'good', line: '多數未來站得住。風險是真的，但不是預設結局。' };
  if (p >= 0.56) return { label: '稍微偏向會', tone: 'warm', line: '比一半多一點——差距小到任何一點變動都會翻盤。' };
  if (p >= 0.44) return { label: '五五波', tone: 'warm', line: '真的還沒定。任何一個旋鈕往哪邊動，答案就翻。' };
  if (p >= 0.3) return { label: '稍微偏向不會', tone: 'bad', line: '多數模擬未來會在終點前結束，但不是壓倒性的。' };
  if (p >= 0.15) return { label: '不太可能', tone: 'bad', line: '模型大致預期這件事會在終點前結束。' };
  return { label: '幾乎不可能', tone: 'bad', line: '幾乎每一種模擬未來都這樣結束，只剩很窄的一條路還站著。' };
}
