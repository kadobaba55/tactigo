/* ============================================================
   TACTIGO — Prototype Game Engine + UI
   Futbol Taktik Kart Oyunu
   ============================================================ */

// ======================== DATA ========================

const POS = {
  FWD: { name:'Forvet',    abbr:'FWD', color:'#2ecc71' },
  MID: { name:'Orta Saha', abbr:'MID', color:'#3498db' },
  DEF: { name:'Defans',    abbr:'DEF', color:'#f59e0b' },
  GK:  { name:'Kaleci',    abbr:'GK',  color:'#ef4444' }
};

function tierOf(ovr) {
  if (ovr >= 90) return 'diamond';
  if (ovr >= 80) return 'gold';
  if (ovr >= 70) return 'silver';
  return 'bronze';
}

// ---- Player Pool ----
const PLAYERS = [
  // FWD
  {n:'Messo',pos:'FWD',ovr:96,sk:'Dribling Kralı',skD:'+30 Gol Gücü'},
  {n:'Roneldo',pos:'FWD',ovr:94,sk:'Hava Topu',skD:'DEF ile +25 Gol Gücü'},
  {n:'Mbuppe',pos:'FWD',ovr:93,sk:'Hız Canavarı',skD:'İlk elde +35 Gol Gücü'},
  {n:'Hooland',pos:'FWD',ovr:92,sk:'Gol Makinesi',skD:'Her FWD için +10 Gol Gücü'},
  {n:'Lewondowski',pos:'FWD',ovr:90,sk:'Pozisyoncu',skD:'+20 Gol Gücü'},
  {n:'Neymer',pos:'FWD',ovr:89},{n:'Selah',pos:'FWD',ovr:89,sk:'Sol Ayak',skD:'+15 Gol Gücü'},
  {n:'Benzamo',pos:'FWD',ovr:88},{n:'Sonny',pos:'FWD',ovr:87},
  {n:'Greezmann',pos:'FWD',ovr:85},{n:'Osimhan',pos:'FWD',ovr:85},
  {n:'Dembolo',pos:'FWD',ovr:84},{n:'Lukako',pos:'FWD',ovr:84},
  {n:'Vlahevic',pos:'FWD',ovr:83},{n:'Rashferd',pos:'FWD',ovr:82},
  {n:'Morete',pos:'FWD',ovr:82},{n:'Giroo',pos:'FWD',ovr:80},
  {n:'Vardy',pos:'FWD',ovr:79},{n:'Ferran',pos:'FWD',ovr:78},
  {n:'Depey',pos:'FWD',ovr:76},{n:'Werner',pos:'FWD',ovr:76},
  {n:'Firminho',pos:'FWD',ovr:77},{n:'Ciro',pos:'FWD',ovr:75},
  {n:'Jota',pos:'FWD',ovr:74},{n:'Origi',pos:'FWD',ovr:70},
  {n:'Toney',pos:'FWD',ovr:73},{n:'Balogun',pos:'FWD',ovr:71},
  // MID
  {n:'De Bruine',pos:'MID',ovr:92,sk:'Vizyon',skD:'Her FWD\'ye +15 Gol Gücü'},
  {n:'Modrik',pos:'MID',ovr:90,sk:'Maestro',skD:'Her farklı poz. +10 Gol Gücü'},
  {n:'Bellinghem',pos:'MID',ovr:88},{n:'Krooze',pos:'MID',ovr:88},
  {n:'Pedre',pos:'MID',ovr:87},{n:'Brunö',pos:'MID',ovr:87,sk:'Penaltı',skD:'+20 Gol Gücü'},
  {n:'Bernordo',pos:'MID',ovr:86},{n:'Valverdo',pos:'MID',ovr:86},
  {n:'Sako',pos:'MID',ovr:85},{n:'Foden',pos:'MID',ovr:85},
  {n:'Ödegård',pos:'MID',ovr:85},{n:'Kante',pos:'MID',ovr:84},
  {n:'Müller',pos:'MID',ovr:84},{n:'Camavingo',pos:'MID',ovr:83},
  {n:'Zielinsky',pos:'MID',ovr:82},{n:'Maddisen',pos:'MID',ovr:82},
  {n:'Gallaghor',pos:'MID',ovr:80},{n:'Mount',pos:'MID',ovr:79},
  {n:'Hendersen',pos:'MID',ovr:76},{n:'Rabiot',pos:'MID',ovr:77},
  {n:'Xhako',pos:'MID',ovr:75},{n:'Fred',pos:'MID',ovr:74},
  {n:'Phillips',pos:'MID',ovr:73},{n:'Winks',pos:'MID',ovr:70},
  // DEF
  {n:'Van Dike',pos:'DEF',ovr:90,sk:'Kale Duvarı',skD:'Her DEF için +15 Gol Gücü'},
  {n:'Kimmerich',pos:'DEF',ovr:88},{n:'Dias',pos:'DEF',ovr:87},
  {n:'Alexonder',pos:'DEF',ovr:86,sk:'Asist Bek',skD:'FWD ile +20 Gol Gücü'},
  {n:'Arauho',pos:'DEF',ovr:85},{n:'Hakime',pos:'DEF',ovr:85},
  {n:'Marquinoz',pos:'DEF',ovr:85},{n:'Saliba',pos:'DEF',ovr:84},
  {n:'Cancello',pos:'DEF',ovr:84},{n:'Kounde',pos:'DEF',ovr:84},
  {n:'Bastoni',pos:'DEF',ovr:84},{n:'Rudeger',pos:'DEF',ovr:83},
  {n:'Robortson',pos:'DEF',ovr:83},{n:'Militow',pos:'DEF',ovr:83},
  {n:'Stones',pos:'DEF',ovr:82},{n:'Upamekano',pos:'DEF',ovr:82},
  {n:'Hernondez',pos:'DEF',ovr:81},{n:'Zinčenko',pos:'DEF',ovr:77},
  {n:'Christenzen',pos:'DEF',ovr:76},{n:'Dalot',pos:'DEF',ovr:75},
  {n:'Maguiro',pos:'DEF',ovr:75},{n:'Lindelöv',pos:'DEF',ovr:74},
  {n:'Lenglay',pos:'DEF',ovr:73},{n:'Emersen',pos:'DEF',ovr:72},
  // GK
  {n:'Courtua',pos:'GK',ovr:90,sk:'Dev Eller',skD:'+30 Gol Gücü'},
  {n:'Allisson',pos:'GK',ovr:89},{n:'Oblok',pos:'GK',ovr:88,sk:'Duvar',skD:'Çarpan +3'},
  {n:'Neüer',pos:'GK',ovr:88},{n:'Ter Stagen',pos:'GK',ovr:87},
  {n:'Edersen',pos:'GK',ovr:86},{n:'Donnarummo',pos:'GK',ovr:85},
  {n:'Maignen',pos:'GK',ovr:85},{n:'De Hea',pos:'GK',ovr:82},
  {n:'Kepo',pos:'GK',ovr:80},{n:'Pickferd',pos:'GK',ovr:76},
  {n:'Ramsdale',pos:'GK',ovr:77},{n:'Sommer',pos:'GK',ovr:78},
  {n:'Neto',pos:'GK',ovr:74},{n:'Sanchez',pos:'GK',ovr:73}
];

// ---- Tactics (highest priority first) ----
const TACTICS = [
  { id:'galacticos', name:'Galacticos 👑', desc:'5 kart, hepsi 90+ overall', bp:120, bm:15,
    check(c){ return c.length===5 && c.every(x=>x.ovr>=90); } },
  { id:'total_futbol', name:'Total Futbol 🌟', desc:'5 ardışık overall', bp:100, bm:10,
    check(c){ if(c.length!==5) return false; const s=c.map(x=>x.ovr).sort((a,b)=>a-b);
      return s.every((v,i)=>i===0||v===s[i-1]+1); } },
  { id:'formasyion_433', name:'4-3-3 Dizilişi ⚽', desc:'1 GK + 1 DEF + 1 MID + 2 FWD', bp:80, bm:8,
    check(c){ if(c.length!==5) return false; const p=posCount(c);
      return p.GK===1&&p.DEF===1&&p.MID===1&&p.FWD===2; } },
  { id:'dortlu', name:'Dörtlü Defans 🏰', desc:'Aynı pozisyondan 4 kart', bp:60, bm:7,
    check(c){ return maxPos(c)>=4; } },
  { id:'hat_trick', name:'Hat-Trick ⚽⚽⚽', desc:'3 kart aynı overall', bp:50, bm:6,
    check(c){ const ov=c.map(x=>x.ovr); return ov.some(v=>ov.filter(x=>x===v).length>=3); } },
  { id:'tiki_taka', name:'Tiki-Taka 🔄', desc:'3 aynı + 2 aynı pozisyon', bp:45, bm:5,
    check(c){ if(c.length<5) return false; const p=posCount(c); const v=Object.values(p);
      return Math.max(...v)>=3 && v.filter(x=>x>=2).length>=2; } },
  { id:'tam_kadro', name:'Tam Kadro 🎯', desc:'4 farklı pozisyon', bp:40, bm:4,
    check(c){ const p=posCount(c); return Object.values(p).filter(x=>x>0).length>=4; } },
  { id:'kontra', name:'Kontra Atak ⚡', desc:'DEF + MID + FWD birlikte', bp:35, bm:4,
    check(c){ const p=posCount(c); return p.DEF>=1&&p.MID>=1&&p.FWD>=1; } },
  { id:'uclu', name:'Üçlü Pres 💪', desc:'Aynı pozisyondan 3 kart', bp:30, bm:3,
    check(c){ return maxPos(c)>=3; } },
  { id:'cift_bek', name:'Çift Bek 🛡️', desc:'2 farklı pozisyon çifti', bp:20, bm:2,
    check(c){ const v=Object.values(posCount(c)); return v.filter(x=>x>=2).length>=2; } },
  { id:'ikili', name:'İkili Kombinasyon ⚽', desc:'Aynı pozisyondan 2 kart', bp:15, bm:2,
    check(c){ return maxPos(c)>=2; } },
  { id:'bireysel', name:'Bireysel Aksyon 🏃', desc:'Eşleşmeyen kartlar', bp:10, bm:1,
    check(){ return true; } }
];

function posCount(cards) {
  const p = {FWD:0,MID:0,DEF:0,GK:0};
  cards.forEach(c => p[c.pos]++);
  return p;
}
function maxPos(cards) { return Math.max(...Object.values(posCount(cards))); }

// ---- Managers ----
const MANAGERS = [
  {id:'forvet_ant',name:'Forvet Antrenörü',emoji:'⚽',desc:'Her FWD kartı +10 Gol Gücü',rarity:'common',cost:4,
    apply(ctx){ ctx.power += ctx.cards.filter(c=>c.pos==='FWD').length*10; }},
  {id:'defans_ust',name:'Defans Ustası',emoji:'🛡️',desc:'Her DEF kartı Çarpan +2',rarity:'common',cost:5,
    apply(ctx){ ctx.mult += ctx.cards.filter(c=>c.pos==='DEF').length*2; }},
  {id:'orta_saha',name:'Orta Saha Ustası',emoji:'🎯',desc:'Her MID kartı Çarpan +1',rarity:'common',cost:4,
    apply(ctx){ ctx.mult += ctx.cards.filter(c=>c.pos==='MID').length; }},
  {id:'kaleci_kocu',name:'Kaleci Koçu',emoji:'🧤',desc:'GK kartları +40 Gol Gücü',rarity:'rare',cost:6,
    apply(ctx){ ctx.power += ctx.cards.filter(c=>c.pos==='GK').length*40; }},
  {id:'genclik',name:'Gençlik Aşığı',emoji:'🌱',desc:'75 altı overall kartlar +20 Gol Gücü',rarity:'common',cost:4,
    apply(ctx){ ctx.cards.forEach(c=>{ if(c.ovr<75) ctx.power+=20; }); }},
  {id:'yildiz',name:'Yıldız Avcısı',emoji:'⭐',desc:'85+ overall kartlar +25 Gol Gücü',rarity:'rare',cost:7,
    apply(ctx){ ctx.cards.forEach(c=>{ if(c.ovr>=85) ctx.power+=25; }); }},
  {id:'taktik_guru',name:'Taktik Guru',emoji:'📋',desc:'"Tam Kadro" da +35 Gol Gücü',rarity:'common',cost:4,
    apply(ctx){ if(ctx.tactic.id==='tam_kadro') ctx.power+=35; }},
  {id:'kontra_ust',name:'Kontra Atak Ustası',emoji:'⚡',desc:'"Kontra Atak" da Çarpan ×2',rarity:'rare',cost:7,
    apply(ctx){ if(ctx.tactic.id==='kontra') ctx.mult*=2; }},
  {id:'tiki_taka_ust',name:'Tiki-Taka Ustası',emoji:'🔄',desc:'"Tiki-Taka" da Çarpan ×2',rarity:'rare',cost:7,
    apply(ctx){ if(ctx.tactic.id==='tiki_taka') ctx.mult*=2; }},
  {id:'gegenpressing',name:'Gegenpressing',emoji:'🔥',desc:'Farklı taktik oynarsan +4 Çarpan',rarity:'rare',cost:6,
    apply(ctx){ if(ctx.lastTactic&&ctx.lastTactic!==ctx.tactic.id) ctx.mult+=4; }},
  {id:'park_bus',name:'Park the Bus',emoji:'🚌',desc:'DEF 2× Gol Gücü, FWD -50%',rarity:'rare',cost:5,
    apply(ctx){ ctx.cards.forEach(c=>{ if(c.pos==='DEF') ctx.power+=c.ovr; if(c.pos==='FWD') ctx.power-=Math.floor(c.ovr*0.4); }); }},
  {id:'transfer_kr',name:'Transfer Kralı',emoji:'💰',desc:'Transfer Penceresi %25 indirim',rarity:'common',cost:4,
    apply(){}},
  {id:'12_adam',name:'12. Adam',emoji:'👥',desc:'El boyutu +1 (9 kart çek)',rarity:'legendary',cost:10,
    apply(){}},
  {id:'sampiyon',name:'Şampiyonlar Ligi',emoji:'🏆',desc:'Maç başında +1 El Hakkı',rarity:'legendary',cost:10,
    apply(){}},
  {id:'super_sub',name:'Süper Yedek',emoji:'🔋',desc:'Son elde Çarpan ×2',rarity:'rare',cost:7,
    apply(ctx){ if(ctx.handsLeft===1) ctx.mult*=2; }},
];

// ---- Tournament Rounds ----
const ROUNDS = [
  {name:'Grup Aşaması',opp:'Küçük Takım FC',target:300,boss:false},
  {name:'Grup Aşaması',opp:'Orta Düzey SK',target:500,boss:false},
  {name:'Grup Aşaması',opp:'Güçlü Takım United',target:800,boss:true},
  {name:'Son 16',opp:'Demir Perde FC',target:1200,boss:false},
  {name:'Çeyrek Final',opp:'Real Madrit CF',target:1800,boss:true},
  {name:'Yarı Final',opp:'Bayern Münih',target:2500,boss:false},
  {name:'Yarı Final',opp:'Maçester City',target:3500,boss:true},
  {name:'FİNAL',opp:'FC Barselona',target:5000,boss:true},
];

const BOSS_RULES = [
  {id:'ofsayt',name:'🚫 Ofsayt Tuzağı',desc:'FWD kartları kullanılamaz',posban:'FWD'},
  {id:'islak',name:'🌧️ Islak Saha',desc:'Tüm overall -10',ovrmod:-10},
  {id:'kirmizi',name:'🟥 Kırmızı Kart',desc:'El boyutu -2',handmod:-2},
  {id:'sessiz',name:'🔇 Sessiz Tribün',desc:'Menajer kartları devre dışı',nomgr:true},
  {id:'son_dk',name:'⏱️ Son Dakika',desc:'-1 El Hakkı',handsmod:-1},
  {id:'deplasman',name:'🏟️ Deplasman',desc:'İlk 2 elde skor %50 azalır',earlyPen:2},
  {id:'kenetlenme',name:'🔒 Kenetlenme',desc:'Sadece DEF ve GK oynanabilir',posallow:['DEF','GK']},
  {id:'sakatlik',name:'🏥 Sakatlık Krizi',desc:'En yüksek 3 kart sakatlandı',injure:3},
];


// ======================== GAME ENGINE ========================

const G = {
  state: null,

  newRun() {
    this.state = {
      round: 0,
      coins: 4,
      deck: [],
      hand: [],
      discard: [],
      selected: new Set(),
      managers: [],
      score: 0,
      target: 0,
      hands: 0,
      discards: 0,
      lastTactic: null,
      bossRule: null,
      handsPlayed: 0,
      shop: null,
      animating: false,
    };
    this.buildStartDeck();
    this.startMatch();
  },

  buildStartDeck() {
    const deck = [];
    const pick = (pos, count, ovrMin, ovrMax) => {
      const pool = PLAYERS.filter(p => p.pos===pos && p.ovr>=ovrMin && p.ovr<=ovrMax);
      const shuffled = [...pool].sort(()=>Math.random()-.5);
      for (let i = 0; i < Math.min(count, shuffled.length); i++) {
        deck.push(this.makeCard(shuffled[i]));
      }
    };
    // Stars (80-89)
    pick('FWD',2,80,89); pick('MID',3,80,89); pick('DEF',3,80,89); pick('GK',1,80,89);
    // Core (72-79)
    pick('FWD',4,70,79); pick('MID',5,70,79); pick('DEF',5,70,79); pick('GK',3,70,79);
    // Fillers (65-71)
    pick('FWD',4,65,76); pick('MID',4,65,76); pick('DEF',4,65,76); pick('GK',2,65,76);
    this.state.deck = deck;
  },

  makeCard(p, edition) {
    const ed = edition || (Math.random()<.08?'form':Math.random()<.05?'star':Math.random()<.02?'legend':'normal');
    return {
      id: Math.random().toString(36).slice(2,9),
      name: p.n, pos: p.pos, ovr: p.ovr,
      skill: p.sk||null, skillDesc: p.skD||null,
      edition: ed, disabled: false,
    };
  },

  startMatch() {
    const s = this.state;
    const r = ROUNDS[s.round];
    s.target = r.target;
    s.score = 0;
    s.hands = 4;
    s.discards = 3;
    s.lastTactic = null;
    s.handsPlayed = 0;
    s.bossRule = null;
    s.selected.clear();

    // Manager: Şampiyonlar Ligi
    if (s.managers.find(m=>m.id==='sampiyon')) s.hands += 1;

    // Boss rule
    if (r.boss) {
      s.bossRule = BOSS_RULES[Math.floor(Math.random()*BOSS_RULES.length)];
      if (s.bossRule.handsmod) s.hands = Math.max(1, s.hands + s.bossRule.handsmod);
    }

    // Rebuild draw pile
    s.deck.forEach(c => c.disabled = false);
    s.discard = [];
    this.shuffle(s.deck);
    s.hand = [];
    this.drawToFull();
    this.applyBossToHand();
    UI.enterGame();
  },

  handSize() {
    let sz = 8;
    if (this.state.managers.find(m=>m.id==='12_adam')) sz += 1;
    if (this.state.bossRule && this.state.bossRule.handmod) sz += this.state.bossRule.handmod;
    return Math.max(3, sz);
  },

  drawToFull() {
    const s = this.state;
    const target = this.handSize();
    while (s.hand.length < target && s.deck.length > 0) {
      s.hand.push(s.deck.pop());
    }
  },

  applyBossToHand() {
    const s = this.state;
    if (!s.bossRule) return;
    const br = s.bossRule;
    if (br.posban) s.hand.forEach(c => { if(c.pos===br.posban) c.disabled=true; });
    if (br.posallow) s.hand.forEach(c => { if(!br.posallow.includes(c.pos)) c.disabled=true; });
    if (br.injure) {
      const sorted = [...s.hand].sort((a,b)=>b.ovr-a.ovr);
      for (let i=0; i<Math.min(br.injure, sorted.length); i++) sorted[i].disabled = true;
    }
  },

  shuffle(arr) {
    for (let i=arr.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]; }
  },

  toggleSelect(idx) {
    const s = this.state;
    if (s.animating) return;
    if (s.hand[idx].disabled) return;
    if (s.selected.has(idx)) { s.selected.delete(idx); }
    else if (s.selected.size < 5) { s.selected.add(idx); }
    UI.updateSelection();
  },

  getSelectedCards() {
    return [...this.state.selected].map(i => this.state.hand[i]);
  },

  getEffectiveOvr(card) {
    let ovr = card.ovr;
    if (this.state.bossRule && this.state.bossRule.ovrmod) ovr += this.state.bossRule.ovrmod;
    return Math.max(1, ovr);
  },

  evaluateTactic(cards) {
    for (const t of TACTICS) {
      if (t.check(cards)) return t;
    }
    return TACTICS[TACTICS.length-1];
  },

  calcScore(cards, tactic) {
    const s = this.state;
    let power = tactic.bp;
    let mult = tactic.bm;

    // Sum card overalls
    cards.forEach(c => { power += this.getEffectiveOvr(c); });

    // Card editions
    cards.forEach(c => {
      if (c.edition==='form') power += 30;
      if (c.edition==='star') mult += 3;
      if (c.edition==='legend') mult = Math.ceil(mult * 1.5);
    });

    // Manager effects
    if (!(s.bossRule && s.bossRule.nomgr)) {
      const ctx = { power, mult, cards, tactic, lastTactic:s.lastTactic, handsLeft:s.hands };
      s.managers.forEach(m => { if(m.apply) m.apply(ctx); });
      power = ctx.power;
      mult = ctx.mult;
    }

    // Boss: early penalty
    if (s.bossRule && s.bossRule.earlyPen && s.handsPlayed < s.bossRule.earlyPen) {
      power = Math.floor(power * 0.5);
    }

    const total = Math.max(0, Math.floor(power * mult));
    return { power, mult, total };
  },

  previewScore() {
    if (this.state.selected.size === 0) return null;
    const cards = this.getSelectedCards();
    const tactic = this.evaluateTactic(cards);
    const score = this.calcScore(cards, tactic);
    return { tactic, ...score };
  },

  async playHand() {
    const s = this.state;
    if (s.selected.size === 0 || s.hands <= 0 || s.animating) return;

    s.animating = true;
    const cards = this.getSelectedCards();
    const tactic = this.evaluateTactic(cards);
    const result = this.calcScore(cards, tactic);

    // Show score popup
    await UI.showScorePopup(tactic, result);

    // Update state
    s.score += result.total;
    s.hands--;
    s.handsPlayed++;
    s.lastTactic = tactic.id;

    // Remove played cards
    const indices = [...s.selected].sort((a,b)=>b-a);
    indices.forEach(i => {
      s.discard.push(s.hand.splice(i, 1)[0]);
    });
    s.selected.clear();

    // Check win
    if (s.score >= s.target) {
      s.animating = false;
      this.winMatch();
      return;
    }

    // Check lose
    if (s.hands <= 0) {
      s.animating = false;
      this.loseMatch();
      return;
    }

    // Draw new cards
    this.drawToFull();
    this.applyBossToHand();
    s.animating = false;
    UI.renderHand();
    UI.updateGameInfo();
  },

  discardSelected() {
    const s = this.state;
    if (s.selected.size === 0 || s.discards <= 0 || s.animating) return;

    s.discards--;
    const indices = [...s.selected].sort((a,b)=>b-a);
    indices.forEach(i => {
      s.discard.push(s.hand.splice(i, 1)[0]);
    });
    s.selected.clear();

    this.drawToFull();
    this.applyBossToHand();
    UI.renderHand();
    UI.updateGameInfo();
  },

  winMatch() {
    const s = this.state;
    const bonus = Math.floor(s.hands * 1) + (ROUNDS[s.round].boss ? 5 : 3);
    const interest = Math.min(5, Math.floor(s.coins / 5));
    s.coins += bonus + interest;
    UI.showResult(true, { bonus, interest, score: s.score, target: s.target });
  },

  loseMatch() {
    UI.showGameOver(false);
  },

  afterResult() {
    const s = this.state;
    s.round++;
    if (s.round >= ROUNDS.length) {
      UI.showGameOver(true);
    } else {
      this.generateShop();
      UI.enterShop();
    }
  },

  generateShop() {
    const s = this.state;
    const discount = s.managers.find(m=>m.id==='transfer_kr') ? 0.75 : 1;
    // Pick random players for sale (higher tier)
    const available = PLAYERS.filter(p => p.ovr >= 78 && !s.deck.find(c=>c.name===p.n));
    this.shuffle(available);
    const players = available.slice(0, 3).map(p => ({
      ...this.makeCard(p),
      cost: Math.max(2, Math.floor((p.ovr - 65) / 5 * discount)),
      sold: false,
    }));
    // Pick random managers
    const ownedIds = new Set(s.managers.map(m=>m.id));
    const mgrs = MANAGERS.filter(m => !ownedIds.has(m.id));
    this.shuffle(mgrs);
    const shopMgrs = mgrs.slice(0, 2).map(m => ({
      ...m,
      cost: Math.floor(m.cost * discount),
      sold: false,
    }));
    s.shop = { players, managers: shopMgrs };
  },

  buyPlayer(idx) {
    const s = this.state;
    const item = s.shop.players[idx];
    if (!item || item.sold || s.coins < item.cost) return;
    s.coins -= item.cost;
    item.sold = true;
    s.deck.push({ id:item.id, name:item.name, pos:item.pos, ovr:item.ovr,
      skill:item.skill, skillDesc:item.skillDesc, edition:item.edition, disabled:false });
    UI.renderShop();
  },

  buyManager(idx) {
    const s = this.state;
    const item = s.shop.managers[idx];
    if (!item || item.sold || s.coins < item.cost || s.managers.length >= 5) return;
    s.coins -= item.cost;
    item.sold = true;
    s.managers.push(MANAGERS.find(m=>m.id===item.id));
    UI.renderShop();
  },

  rerollShop() {
    if (this.state.coins < 5) return;
    this.state.coins -= 5;
    this.generateShop();
    UI.renderShop();
  },

  nextMatch() {
    this.startMatch();
  },

  sortHand(by) {
    const s = this.state;
    s.selected.clear();
    if (by === 'pos') {
      const order = {GK:0,DEF:1,MID:2,FWD:3};
      s.hand.sort((a,b) => order[a.pos]-order[b.pos] || b.ovr-a.ovr);
    } else {
      s.hand.sort((a,b) => b.ovr - a.ovr);
    }
    UI.renderHand();
  }
};


// ======================== UI ========================

const UI = {
  screens: {},
  els: {},

  init() {
    // Cache screen refs
    ['menu','game','shop','result','gameover'].forEach(id => {
      this.screens[id] = document.getElementById('screen-'+id);
    });
    // Cache element refs
    const ids = ['round-badge','match-label','opponent-name','score-cur','score-tgt',
      'hands-val','disc-val','coin-val','hand-container','tactic-name','tactic-detail',
      'score-popup','sp-tactic','sp-chips','sp-mult','sp-total','boss-banner',
      'manager-strip','shop-coin-val','shop-players','shop-managers',
      'result-title','result-body','go-title','go-body','play-sub','disc-sub',
      'btn-play','btn-discard','tactic-table'];
    ids.forEach(id => { this.els[id] = document.getElementById(id); });

    this.buildTacticTable();
    this.bindEvents();
    this.showScreen('menu');
  },

  showScreen(name) {
    Object.values(this.screens).forEach(s => s.classList.remove('active'));
    this.screens[name].classList.add('active');
  },

  enterGame() {
    this.showScreen('game');
    this.renderHand();
    this.updateGameInfo();
    this.renderManagers();

    const r = ROUNDS[G.state.round];
    this.els['round-badge'].textContent = `Tur ${G.state.round+1}/8`;
    this.els['match-label'].textContent = r.name;
    this.els['opponent-name'].textContent = `vs ${r.opp}`;

    // Boss banner
    if (G.state.bossRule) {
      this.els['boss-banner'].textContent = `BOSS: ${G.state.bossRule.name} — ${G.state.bossRule.desc}`;
      this.els['boss-banner'].classList.remove('hidden');
    } else {
      this.els['boss-banner'].classList.add('hidden');
    }
  },

  renderHand() {
    const container = this.els['hand-container'];
    container.innerHTML = '';
    const hand = G.state.hand;
    const n = hand.length;
    hand.forEach((card, idx) => {
      const el = this.createCardEl(card, idx, n);
      el.addEventListener('click', () => G.toggleSelect(idx));
      container.appendChild(el);
    });
    this.updateSelection();
  },

  createCardEl(card, idx, total) {
    const div = document.createElement('div');
    const tier = tierOf(card.ovr);
    const posLow = card.pos.toLowerCase();
    div.className = `card card-${posLow} card-${tier}`;
    if (card.edition !== 'normal') div.classList.add(`card-${card.edition}`);
    if (card.disabled) div.classList.add('disabled-card');
    div.dataset.idx = idx;

    // Fan rotation
    const mid = (total - 1) / 2;
    const angle = (idx - mid) * 2.5;
    const yOff = Math.abs(idx - mid) * 3;
    div.style.transform = `rotate(${angle}deg) translateY(${yOff}px)`;
    div.style.animationDelay = `${idx * 0.04}s`;
    div.classList.add('card-enter');

    const editionBadge = card.edition === 'form' ? '⚡' : card.edition === 'star' ? '🌟' : card.edition === 'legend' ? '👑' : '';

    div.innerHTML = `
      <div class="card-inner">
        <span class="card-pos pos-${posLow}">${card.pos}</span>
        ${editionBadge ? `<span class="card-edition">${editionBadge}</span>` : ''}
        <span class="card-ovr">${G.getEffectiveOvr(card)}</span>
        <span class="card-name">${card.name}</span>
        ${card.skill ? `<span class="card-skill">${card.skill}</span>` : ''}
        <div class="card-shimmer"></div>
      </div>
    `;
    return div;
  },

  updateSelection() {
    const container = this.els['hand-container'];
    const cards = container.querySelectorAll('.card');
    const hand = G.state.hand;
    const total = hand.length;

    cards.forEach((el, idx) => {
      const mid = (total - 1) / 2;
      const angle = (idx - mid) * 2.5;
      const yOff = Math.abs(idx - mid) * 3;

      if (G.state.selected.has(idx)) {
        el.classList.add('selected');
        el.style.transform = `rotate(${angle}deg) translateY(${-35 + yOff}px) scale(1.08)`;
      } else {
        el.classList.remove('selected');
        el.style.transform = `rotate(${angle}deg) translateY(${yOff}px)`;
      }
    });

    // Update tactic preview
    const preview = G.previewScore();
    const nameEl = this.els['tactic-name'];
    const detEl = this.els['tactic-detail'];
    const playBtn = this.els['btn-play'];
    const discBtn = this.els['btn-discard'];
    const playSub = this.els['play-sub'];
    const discSub = this.els['disc-sub'];

    if (preview) {
      nameEl.textContent = preview.tactic.name;
      nameEl.classList.remove('idle');
      detEl.textContent = `Gol Gücü ${preview.power} × ${preview.mult} = ${preview.total}`;
      playBtn.disabled = false;
      playSub.textContent = `${G.state.selected.size} kart`;
    } else {
      nameEl.textContent = 'Kart Seç';
      nameEl.classList.add('idle');
      detEl.textContent = '';
      playBtn.disabled = true;
      playSub.textContent = 'Kart seç';
    }

    discBtn.disabled = G.state.selected.size === 0 || G.state.discards <= 0;
    discSub.textContent = G.state.selected.size > 0 ? `${G.state.selected.size} kart` : 'Kart seç';
  },

  updateGameInfo() {
    this.els['score-cur'].textContent = G.state.score;
    this.els['score-tgt'].textContent = G.state.target;
    this.els['hands-val'].textContent = G.state.hands;
    this.els['disc-val'].textContent = G.state.discards;
    this.els['coin-val'].textContent = G.state.coins;
  },

  renderManagers() {
    const strip = this.els['manager-strip'];
    strip.innerHTML = '';
    const disabled = G.state.bossRule && G.state.bossRule.nomgr;
    G.state.managers.forEach(m => {
      const chip = document.createElement('div');
      chip.className = `mgr-chip${disabled ? ' disabled-mgr' : ''}`;
      chip.innerHTML = `<span class="mgr-emoji">${m.emoji}</span><span class="mgr-name">${m.name}</span>`;
      chip.title = m.desc;
      strip.appendChild(chip);
    });
    if (G.state.managers.length === 0) {
      strip.innerHTML = '<span style="color:var(--text-dim);font-size:.8rem;padding:.3rem">Menajer yok — Transfer Penceresi\'nden satın al</span>';
    }
  },

  showScorePopup(tactic, result) {
    return new Promise(resolve => {
      const popup = this.els['score-popup'];
      popup.classList.remove('hidden');
      this.els['sp-tactic'].textContent = tactic.name;
      this.els['sp-chips'].textContent = '0';
      this.els['sp-mult'].textContent = '0';
      this.els['sp-total'].textContent = '0';

      // Animate numbers
      this.animateNumber(this.els['sp-chips'], 0, result.power, 600, () => {
        this.animateNumber(this.els['sp-mult'], 0, result.mult, 400, () => {
          setTimeout(() => {
            this.els['sp-total'].textContent = result.total.toLocaleString();
            this.els['sp-total'].classList.add('score-bump');
            // Bump main score
            setTimeout(() => {
              popup.classList.add('hidden');
              this.els['sp-total'].classList.remove('score-bump');
              this.els['score-cur'].textContent = G.state.score + result.total;
              this.els['score-cur'].classList.add('bump');
              setTimeout(() => this.els['score-cur'].classList.remove('bump'), 400);
              resolve();
            }, 1200);
          }, 200);
        });
      });
    });
  },

  animateNumber(el, from, to, duration, cb) {
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3); // ease out cubic
      el.textContent = Math.floor(from + (to - from) * ease);
      if (t < 1) requestAnimationFrame(step);
      else if (cb) cb();
    };
    requestAnimationFrame(step);
  },

  // ---- Shop ----
  enterShop() {
    this.showScreen('shop');
    this.renderShop();
  },

  renderShop() {
    const s = G.state;
    this.els['shop-coin-val'].textContent = s.coins;

    // Players
    const pContainer = this.els['shop-players'];
    pContainer.innerHTML = '';
    s.shop.players.forEach((p, i) => {
      const div = document.createElement('div');
      div.className = `shop-item${p.sold ? ' sold' : ''}`;
      const tier = tierOf(p.ovr);
      div.innerHTML = `
        <div class="card card-${p.pos.toLowerCase()} card-${tier}" style="width:90px;height:130px;margin:0;cursor:pointer;position:relative">
          <div class="card-inner">
            <span class="card-pos pos-${p.pos.toLowerCase()}">${p.pos}</span>
            <span class="card-ovr" style="font-size:1.8rem">${p.ovr}</span>
            <span class="card-name">${p.name}</span>
            ${p.skill ? `<span class="card-skill">${p.skill}</span>` : ''}
          </div>
        </div>
        <span class="shop-price">${p.sold ? 'SATILDI' : p.cost + '🪙'}</span>
      `;
      if (!p.sold) div.addEventListener('click', () => G.buyPlayer(i));
      pContainer.appendChild(div);
    });

    // Managers
    const mContainer = this.els['shop-managers'];
    mContainer.innerHTML = '';
    s.shop.managers.forEach((m, i) => {
      const div = document.createElement('div');
      div.className = `shop-item shop-mgr${m.sold ? ' sold' : ''}`;
      div.innerHTML = `
        <span class="shop-mgr-emoji">${m.emoji}</span>
        <span class="shop-mgr-name">${m.name}</span>
        <span class="shop-mgr-desc">${m.desc}</span>
        <span class="shop-mgr-rarity rarity-${m.rarity}">${m.rarity==='common'?'Yaygın':m.rarity==='rare'?'Nadir':'Efsanevi'}</span>
        <span class="shop-price">${m.sold ? (s.managers.length>=5?'DOLU':'SATILDI') : m.cost + '🪙'}</span>
      `;
      if (!m.sold) div.addEventListener('click', () => G.buyManager(i));
      mContainer.appendChild(div);
    });
  },

  // ---- Result ----
  showResult(won, data) {
    this.showScreen('result');
    const title = this.els['result-title'];
    const body = this.els['result-body'];

    if (won) {
      title.textContent = '⚽ Maç Kazanıldı!';
      body.innerHTML = `
        <div class="stat-row"><span class="stat-label">Skor</span><span class="stat-val">${data.score} / ${data.target}</span></div>
        <div class="stat-row"><span class="stat-label">Maç Bonusu</span><span class="stat-val" style="color:var(--gold)">+${data.bonus}🪙</span></div>
        <div class="stat-row"><span class="stat-label">Faiz</span><span class="stat-val" style="color:var(--gold)">+${data.interest}🪙</span></div>
        <div class="stat-row"><span class="stat-label">Toplam Coin</span><span class="stat-val" style="color:var(--gold)">${G.state.coins}🪙</span></div>
      `;
    }
  },

  showGameOver(won) {
    this.showScreen('gameover');
    const title = this.els['go-title'];
    const body = this.els['go-body'];
    const box = document.querySelector('.gameover-box');
    box.classList.remove('victory','defeat');

    if (won) {
      box.classList.add('victory');
      title.textContent = '🏆 TURNUVA ŞAMPİYONU!';
      body.innerHTML = `
        <div class="stat-row"><span class="stat-label">Turu Geçildi</span><span class="stat-val">${G.state.round+1} / 8</span></div>
        <div class="stat-row"><span class="stat-label">Son Skor</span><span class="stat-val">${G.state.score}</span></div>
        <div class="stat-row"><span class="stat-label">Menajer Sayısı</span><span class="stat-val">${G.state.managers.length}</span></div>
        <div class="stat-row"><span class="stat-label">Deste Boyutu</span><span class="stat-val">${G.state.deck.length + G.state.hand.length + G.state.discard.length}</span></div>
        <p style="margin-top:1rem;color:var(--gold);font-size:1.1rem">Tebrikler! Kupayı kaldırdın! 🎉</p>
      `;
    } else {
      box.classList.add('defeat');
      title.textContent = '😔 Turnuva Bitti';
      const r = ROUNDS[G.state.round];
      body.innerHTML = `
        <div class="stat-row"><span class="stat-label">Elenen Tur</span><span class="stat-val">${r.name}</span></div>
        <div class="stat-row"><span class="stat-label">Rakip</span><span class="stat-val">${r.opp}</span></div>
        <div class="stat-row"><span class="stat-label">Skor</span><span class="stat-val">${G.state.score} / ${G.state.target}</span></div>
        <div class="stat-row"><span class="stat-label">Ulaşılan Tur</span><span class="stat-val">${G.state.round+1} / 8</span></div>
        <p style="margin-top:1rem;color:var(--text-dim)">Tekrar dene — her run farklı!</p>
      `;
    }
  },

  buildTacticTable() {
    const table = this.els['tactic-table'];
    if (!table) return;
    table.innerHTML = `
      <div class="tt-row tt-header"><span>Taktik</span><span>Koşul</span><span>Gol Gücü</span><span>Çarpan</span></div>
      ${TACTICS.map(t => `
        <div class="tt-row">
          <span class="tt-name">${t.name}</span>
          <span class="tt-desc">${t.desc}</span>
          <span class="tt-power">${t.bp}</span>
          <span class="tt-mult">×${t.bm}</span>
        </div>
      `).join('')}
    `;
  },

  // ---- Events ----
  bindEvents() {
    document.getElementById('btn-new-run').addEventListener('click', () => G.newRun());
    this.els['btn-play'].addEventListener('click', () => G.playHand());
    this.els['btn-discard'].addEventListener('click', () => G.discardSelected());
    document.getElementById('btn-sort-pos').addEventListener('click', () => G.sortHand('pos'));
    document.getElementById('btn-sort-ovr').addEventListener('click', () => G.sortHand('ovr'));
    document.getElementById('btn-result-continue').addEventListener('click', () => G.afterResult());
    document.getElementById('btn-next-match').addEventListener('click', () => G.nextMatch());
    document.getElementById('btn-reroll').addEventListener('click', () => G.rerollShop());
    document.getElementById('btn-go-menu').addEventListener('click', () => this.showScreen('menu'));
    document.getElementById('btn-how-to').addEventListener('click', () => {
      document.getElementById('modal-howto').classList.add('active');
    });
    document.getElementById('btn-close-howto').addEventListener('click', () => {
      document.getElementById('modal-howto').classList.remove('active');
    });
  }
};


// ======================== INIT ========================
document.addEventListener('DOMContentLoaded', () => UI.init());
