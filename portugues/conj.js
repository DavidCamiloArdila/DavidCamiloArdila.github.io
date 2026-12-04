// Motor de conjugación (português do Brasil). Personas: eu, você/ele/ela, nós, vocês/eles/elas.
var CONJ = (() => {
  const TENSES = [
    { k: 'pres', n: 'Presente', g: 'Indicativo' },
    { k: 'perf', n: 'Pretérito perfeito', g: 'Indicativo' },
    { k: 'imp', n: 'Pretérito imperfeito', g: 'Indicativo' },
    { k: 'fut', n: 'Futuro do presente', g: 'Indicativo' },
    { k: 'cond', n: 'Futuro do pretérito (condicional)', g: 'Indicativo' },
    { k: 'psub', n: 'Presente do subjuntivo', g: 'Subjuntivo' },
    { k: 'isub', n: 'Imperfeito do subjuntivo', g: 'Subjuntivo' },
    { k: 'fsub', n: 'Futuro do subjuntivo', g: 'Subjuntivo' },
    { k: 'impv', n: 'Imperativo (você, nós, vocês)', g: 'Imperativo' },
    { k: 'irinf', n: 'Futuro com ir + infinitivo', g: 'Compostos' },
    { k: 'ger', n: 'Estar + gerúndio (presente contínuo)', g: 'Compostos' },
    { k: 'pcomp', n: 'Pretérito perfeito composto (ter + particípio)', g: 'Compostos' },
    { k: 'mqp', n: 'Mais-que-perfeito composto (tinha + particípio)', g: 'Compostos' },
  ];
  const PERSONS = [['eu'], ['você', 'ele', 'ela', 'a gente'], ['nós'], ['vocês', 'eles', 'elas']];

  // Regulares: [infinitivo, español, eu del presente si cambia, particípio si es irregular]
  const REG = [
    ['falar', 'hablar'], ['trabalhar', 'trabajar'], ['estudar', 'estudiar'], ['morar', 'vivir (residir)'],
    ['gostar', 'gustar'], ['comprar', 'comprar'], ['viajar', 'viajar'], ['chegar', 'llegar'],
    ['ficar', 'quedarse'], ['começar', 'empezar'], ['almoçar', 'almorzar'], ['pagar', 'pagar', 0, 'pago'],
    ['tomar', 'tomar'], ['acordar', 'despertarse'], ['jantar', 'cenar'], ['levar', 'llevar'],
    ['ajudar', 'ayudar'], ['esperar', 'esperar'], ['pensar', 'pensar'], ['achar', 'creer / encontrar'],
    ['deixar', 'dejar'], ['encontrar', 'encontrar'], ['voltar', 'volver'], ['procurar', 'buscar'],
    ['lembrar', 'recordar'], ['precisar', 'necesitar'], ['ganhar', 'ganar', 0, 'ganho'],
    ['gastar', 'gastar', 0, 'gasto'], ['chamar', 'llamar'], ['andar', 'caminar'], ['cozinhar', 'cocinar'],
    ['limpar', 'limpiar'], ['conversar', 'conversar'], ['explicar', 'explicar'], ['perguntar', 'preguntar'],
    ['brincar', 'jugar (niños)'], ['jogar', 'jugar (deporte)'], ['alugar', 'alquilar'], ['contar', 'contar'],
    ['arrumar', 'ordenar / arreglar'], ['dançar', 'bailar'], ['tocar', 'tocar'],
    ['comer', 'comer'], ['beber', 'beber'], ['escrever', 'escribir', 0, 'escrito'], ['aprender', 'aprender'],
    ['vender', 'vender'], ['correr', 'correr'], ['entender', 'entender'], ['viver', 'vivir'],
    ['receber', 'recibir'], ['responder', 'responder'], ['bater', 'golpear / tocar (puerta)'],
    ['conhecer', 'conocer', 'conheço'], ['parecer', 'parecer', 'pareço'], ['esquecer', 'olvidar', 'esqueço'],
    ['perder', 'perder', 'perco'],
    ['partir', 'partir / salir'], ['abrir', 'abrir', 0, 'aberto'], ['decidir', 'decidir'], ['assistir', 'ver (TV) / asistir'],
    ['discutir', 'discutir'], ['dividir', 'dividir'], ['permitir', 'permitir'], ['dormir', 'dormir', 'durmo'],
    ['preferir', 'preferir', 'prefiro'], ['sentir', 'sentir', 'sinto'], ['seguir', 'seguir', 'sigo'],
    ['conseguir', 'conseguir / lograr', 'consigo'], ['servir', 'servir', 'sirvo'], ['repetir', 'repetir', 'repito'],
    ['vestir', 'vestir', 'visto'], ['pedir', 'pedir', 'peço'], ['ouvir', 'oír / escuchar', 'ouço'],
    ['curtir', 'disfrutar, gozar'], ['mentir', 'mentir', 'minto'], ['subir', 'subir', 0, 0, 'subo sobe subimos sobem'],
    ['fugir', 'huir', 0, 0, 'fujo foge fugimos fogem'], ['cobrir', 'cubrir', 0, 'coberto', 'cubro cobre cobrimos cobrem'],
  ];

  // Irregulares escritos a mano. fs = raíz de futuro/condicional.
  const IRR = {
    ser: { es: 'ser', fs: 'ser', pp: 'sido', pres: 'sou é somos são', perf: 'fui foi fomos foram', imp: 'era era éramos eram',
      psub: 'seja seja sejamos sejam', isub: 'fosse fosse fôssemos fossem', fsub: 'for for formos forem' },
    estar: { es: 'estar', fs: 'estar', pp: 'estado', pres: 'estou está estamos estão', perf: 'estive esteve estivemos estiveram',
      imp: 'estava estava estávamos estavam', psub: 'esteja esteja estejamos estejam',
      isub: 'estivesse estivesse estivéssemos estivessem', fsub: 'estiver estiver estivermos estiverem' },
    ter: { es: 'tener', fs: 'ter', pp: 'tido', pres: 'tenho tem temos têm', perf: 'tive teve tivemos tiveram', imp: 'tinha tinha tínhamos tinham',
      psub: 'tenha tenha tenhamos tenham', isub: 'tivesse tivesse tivéssemos tivessem', fsub: 'tiver tiver tivermos tiverem' },
    ir: { es: 'ir', fs: 'ir', pp: 'ido', pres: 'vou vai vamos vão', perf: 'fui foi fomos foram', imp: 'ia ia íamos iam',
      psub: 'vá vá vamos vão', isub: 'fosse fosse fôssemos fossem', fsub: 'for for formos forem' },
    fazer: { es: 'hacer', fs: 'far', pp: 'feito', pres: 'faço faz fazemos fazem', perf: 'fiz fez fizemos fizeram', imp: 'fazia fazia fazíamos faziam',
      psub: 'faça faça façamos façam', isub: 'fizesse fizesse fizéssemos fizessem', fsub: 'fizer fizer fizermos fizerem' },
    poder: { es: 'poder', fs: 'poder', pp: 'podido', pres: 'posso pode podemos podem', perf: 'pude pôde pudemos puderam', imp: 'podia podia podíamos podiam',
      psub: 'possa possa possamos possam', isub: 'pudesse pudesse pudéssemos pudessem', fsub: 'puder puder pudermos puderem' },
    querer: { es: 'querer', fs: 'querer', pp: 'querido', pres: 'quero quer queremos querem', perf: 'quis quis quisemos quiseram',
      imp: 'queria queria queríamos queriam', psub: 'queira queira queiramos queiram',
      isub: 'quisesse quisesse quiséssemos quisessem', fsub: 'quiser quiser quisermos quiserem' },
    dizer: { es: 'decir', fs: 'dir', pp: 'dito', pres: 'digo diz dizemos dizem', perf: 'disse disse dissemos disseram', imp: 'dizia dizia dizíamos diziam',
      psub: 'diga diga digamos digam', isub: 'dissesse dissesse disséssemos dissessem', fsub: 'disser disser dissermos disserem' },
    trazer: { es: 'traer', fs: 'trar', pp: 'trazido', pres: 'trago traz trazemos trazem', perf: 'trouxe trouxe trouxemos trouxeram',
      imp: 'trazia trazia trazíamos traziam', psub: 'traga traga tragamos tragam',
      isub: 'trouxesse trouxesse trouxéssemos trouxessem', fsub: 'trouxer trouxer trouxermos trouxerem' },
    ver: { es: 'ver', fs: 'ver', pp: 'visto', pres: 'vejo vê vemos veem', perf: 'vi viu vimos viram', imp: 'via via víamos viam',
      psub: 'veja veja vejamos vejam', isub: 'visse visse víssemos vissem', fsub: 'vir vir virmos virem' },
    vir: { es: 'venir', fs: 'vir', pp: 'vindo', ger: 'vindo', pres: 'venho vem vimos vêm', perf: 'vim veio viemos vieram', imp: 'vinha vinha vínhamos vinham',
      psub: 'venha venha venhamos venham', isub: 'viesse viesse viéssemos viessem', fsub: 'vier vier viermos vierem' },
    dar: { es: 'dar', fs: 'dar', pp: 'dado', pres: 'dou dá damos dão', perf: 'dei deu demos deram', imp: 'dava dava dávamos davam',
      psub: 'dê dê demos deem', isub: 'desse desse déssemos dessem', fsub: 'der der dermos derem' },
    saber: { es: 'saber', fs: 'saber', pp: 'sabido', pres: 'sei sabe sabemos sabem', perf: 'soube soube soubemos souberam', imp: 'sabia sabia sabíamos sabiam',
      psub: 'saiba saiba saibamos saibam', isub: 'soubesse soubesse soubéssemos soubessem', fsub: 'souber souber soubermos souberem' },
    'pôr': { es: 'poner', fs: 'por', pp: 'posto', ger: 'pondo', pres: 'ponho põe pomos põem', perf: 'pus pôs pusemos puseram', imp: 'punha punha púnhamos punham',
      psub: 'ponha ponha ponhamos ponham', isub: 'pusesse pusesse puséssemos pusessem', fsub: 'puser puser pusermos puserem' },
    ler: { es: 'leer', fs: 'ler', pp: 'lido', pres: 'leio lê lemos leem', perf: 'li leu lemos leram', imp: 'lia lia líamos liam',
      psub: 'leia leia leiamos leiam', isub: 'lesse lesse lêssemos lessem', fsub: 'ler ler lermos lerem' },
    sair: { es: 'salir', fs: 'sair', pp: 'saído', pres: 'saio sai saímos saem', perf: 'saí saiu saímos saíram', imp: 'saía saía saíamos saíam',
      psub: 'saia saia saiamos saiam', isub: 'saísse saísse saíssemos saíssem', fsub: 'sair sair sairmos saírem' },
  };

  // Verbos en -air (cair, atrair, trair): mismo patrón que sair.
  for (const [pre, es] of [['c', 'caer'], ['atr', 'atraer'], ['tr', 'traicionar']]) {
    const d = { es, fs: pre + 'air', pp: pre + 'aído' };
    for (const k of ['pres', 'perf', 'imp', 'psub', 'isub', 'fsub']) d[k] = IRR.sair[k].split(' ').map(w => pre + w.slice(1)).join(' ');
    IRR[pre + 'air'] = d;
  }
  // Derivados de pôr y vir (P2): mismas formas con prefijo; vem → -vém por ser oxítona.
  const DER = { 'pôr': [['com', 'componer'], ['pro', 'proponer'], ['su', 'suponer'], ['dis', 'disponer'], ['ex', 'exponer'], ['im', 'imponer']],
    vir: [['con', 'convenir'], ['inter', 'intervenir']] };
  for (const [base, list] of Object.entries(DER)) for (const [pre, es] of list) {
    const b = IRR[base], d = { es, der: true, fs: pre + b.fs, pp: pre + b.pp, ger: b.ger && pre + b.ger };
    for (const k of ['pres', 'perf', 'imp', 'psub', 'isub', 'fsub']) d[k] = b[k].split(' ').map(w => w === 'vem' ? pre + 'vém' : pre + w).join(' ');
    IRR[pre + (base === 'pôr' ? 'por' : 'vir')] = d;
  }
  const soft = s => s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c'); // antes de "e"
  const four = s => s.split(' ');

  function regular([inf, es, eu, pp, pres]) {
    const t = inf.slice(-2), s = inf.slice(0, -2), ar = t === 'ar', er = t === 'er';
    if (pres) pres = four(pres);
    const euP = pres ? pres[0] : eu || s + 'o', sub = euP.slice(0, -1);
    return {
      inf, es, irr: false, chg: !!(eu || pres),
      pp: pp || s + (ar ? 'ado' : 'ido'), ger: s + t[0] + 'ndo',
      pres: pres || [euP, s + (ar ? 'a' : 'e'), s + (ar ? 'amos' : er ? 'emos' : 'imos'), s + (ar ? 'am' : 'em')],
      perf: ar ? [soft(s) + 'ei', s + 'ou', s + 'amos', s + 'aram']
        : er ? [s + 'i', s + 'eu', s + 'emos', s + 'eram'] : [s + 'i', s + 'iu', s + 'imos', s + 'iram'],
      imp: ar ? [s + 'ava', s + 'ava', s + 'ávamos', s + 'avam'] : [s + 'ia', s + 'ia', s + 'íamos', s + 'iam'],
      fs: inf,
      psub: ar ? [soft(sub) + 'e', soft(sub) + 'e', soft(sub) + 'emos', soft(sub) + 'em']
        : [sub + 'a', sub + 'a', sub + 'amos', sub + 'am'],
      isub: ar ? [s + 'asse', s + 'asse', s + 'ássemos', s + 'assem']
        : er ? [s + 'esse', s + 'esse', s + 'êssemos', s + 'essem'] : [s + 'isse', s + 'isse', s + 'íssemos', s + 'issem'],
      fsub: [inf, inf, inf + 'mos', inf + 'em'],
    };
  }
  function irregular(inf, d) {
    const v = { inf, es: d.es, irr: true, der: !!d.der, pp: d.pp, ger: d.ger || inf.slice(0, -1) + 'ndo', fs: d.fs };
    for (const k of ['pres', 'perf', 'imp', 'psub', 'isub', 'fsub']) v[k] = four(d[k]);
    return v;
  }
  const VERBS = [...REG.map(regular), ...Object.entries(IRR).map(([k, d]) => irregular(k, d))];
  const BY = Object.fromEntries(VERBS.map(v => [v.inf, v]));
  const aux = k => BY[k];
  // Futuro y condicional + compuestos, derivados para todos.
  for (const v of VERBS) {
    v.fut = [v.fs + 'ei', v.fs + 'á', v.fs + 'emos', v.fs + 'ão'];
    v.cond = [v.fs + 'ia', v.fs + 'ia', v.fs + 'íamos', v.fs + 'iam'];
  }
  for (const v of VERBS) {
    v.irinf = aux('ir').pres.map(a => a + ' ' + v.inf);
    v.ger4 = aux('estar').pres.map(a => a + ' ' + v.ger);
    v.pcomp = aux('ter').pres.map(a => a + ' ' + v.pp);
    v.mqp = aux('ter').imp.map(a => a + ' ' + v.pp);
    v.impv = [null, v.psub[1], v.psub[2], v.psub[3]];
  }
  const form = (inf, tense, p) => (tense === 'ger' ? BY[inf].ger4 : BY[inf][tense])[p];
  // Divide una forma para enseñarla: raíz + terminación (reg), con cambio ortográfico (spell), irregular (irr) o compuesta (comp).
  const PURE = {}, COMP = ['irinf', 'ger', 'pcomp', 'mqp'], FROM_INF = ['fut', 'cond', 'fsub'];
  function parts(inf, t, p) {
    const f = form(inf, t, p);
    if (f == null) return null;
    if (COMP.includes(t)) { const i = f.indexOf(' '); return { kind: 'comp', aux: f.slice(0, i), main: f.slice(i + 1), full: f }; }
    const r = (PURE[inf] ??= regular([inf, '']));
    const pure = t === 'fut' ? [inf + 'ei', inf + 'á', inf + 'emos', inf + 'ão'] : t === 'cond' ? [inf + 'ia', inf + 'ia', inf + 'íamos', inf + 'iam'] : t === 'impv' ? r.psub : r[t];
    if (f !== pure[p]) return { kind: 'irr', full: f };
    const s = inf.slice(0, -2), sf = soft(s);
    const stem = FROM_INF.includes(t) && f.startsWith(inf) ? inf : sf !== s && f.startsWith(sf) ? sf : s;
    return { kind: stem === sf && sf !== s ? 'spell' : 'reg', stem, end: f.slice(stem.length), full: f };
  }
  return { TENSES, PERSONS, VERBS, BY, form, parts };
})();
if (typeof module !== 'undefined') module.exports = CONJ;
