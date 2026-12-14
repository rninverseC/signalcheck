// These are hand-authored request patterns, not a translation dictionary or a
// multilingual trained model. Both Chinese writing systems are checked.
export const LANGUAGES = [
  { code: 'en', name: 'English' }, { code: 'es', name: 'Spanish · Español' },
  { code: 'zh', name: 'Chinese · 简体中文' }, { code: 'zh-Hant', name: 'Chinese · 繁體中文' },
];
export const languageName = code => LANGUAGES.find(item => item.code === code)?.name ?? code;
const rule = (id, pattern) => ({ id, pattern });
export const LANGUAGE_RULES = {
  es: [
    rule('credentials', /\b(?:env[ií]a(?:nos|me)?|enviar|env[ií]e(?:nos|me)?|manda(?:nos|me)?|comparte|comparta|proporciona|proporcione|dime|d[ií]ganos|responde\s+con)\b[^.!?\n]{0,65}?\b(?:contrase[nñ]a|clave\s+de\s+acceso|pin|otp|c[oó]digo\s+(?:de\s+(?:verificaci[oó]n|seguridad|autenticaci[oó]n)|de\s+un\s+solo\s+uso))\b/giu),
    rule('credentials-entry', /\b(?:introduce|introduzca|ingresa|ingrese|verifica|verifique|confirma|confirme)\b[^.!?\n]{0,65}?\b(?:contrase[nñ]a|pin|c[oó]digo\s+de\s+(?:verificaci[oó]n|seguridad))\b/giu),
    rule('financial-info', /\b(?:env[ií]a|env[ií]e|comparte|comparta|proporciona|proporcione|introduce|introduzca|actualiza|actualice)\b[^.!?\n]{0,65}?\b(?:n[uú]mero\s+de\s+(?:seguro\s+social|tarjeta)|datos\s+(?:bancarios|de\s+(?:tu\s+)?tarjeta)|cuenta\s+bancaria)\b/giu),
    rule('financial-info', /\b(?:introduce|introduzca|ingresa|ingrese|rellena|rellene|facilita|facilite|actualiza|actualice|confirma|confirme)\b[^.!?\n]{0,65}?\b(?:datos\s+(?:bancarios|de\s+(?:la|su|tu)\s+tarjeta)|n[uú]mero\s+de\s+(?:la\s+|su\s+|tu\s+)?(?:tarjeta|cuenta))\b/giu),
    rule('credentials', /\bc[oó]digo\b[^!?\n]{0,90}?\b(?:reenv[ií]a\w*|me\s+lo\s+(?:puedes?\s+)?(?:env[ií]a\w*|manda\w*|pasa\w*|dices?))\b/giu),
    rule('mistaken-payment', /\b(?:enviado|mandado|transferido|ingresado|envi[eé]|mand[eé])\b[^.!?\n]{0,70}?\bpor\s+(?:error|equivocaci[oó]n)\b[\s\S]{0,140}?\b(?:devolver\w*|devuelv\w+|reenv[ií]\w+)\b/giu),
    rule('new-number', /\bhola\s+(?:mam[aá]|pap[aá]|mami|papi|abuel[ao])(?!\p{L})[\s\S]{0,220}?\b(?:n[uú]mero\s+nuevo|nuevo\s+n[uú]mero|(?:roto|ca[ií]do|perdido|robado)\s+el\s+(?:m[oó]vil|tel[eé]fono|celular))\b/giu),
    rule('repay-request', /\b(?:transferencia|transfi[eé]r\w+|env[ií]\w+|prest\w+|bizum)\b[\s\S]{0,110}?\b(?:te\s+lo\s+devuelvo|te\s+los\s+devuelvo|te\s+lo\s+pago)\b/giu),
    rule('boss-request', /\b(?:en\s+una\s+reuni[oó]n|reunido)\b[^.!?\n]{0,60}?\bno\s+puedo\s+(?:hablar|llamar|atender)\b[\s\S]{0,60}?\b(?:necesito\s+que|puedes|por\s+favor)\b/giu),
    rule('unusual-payment', /\b(?:paga|pague|pagar|pago|env[ií]a|env[ií]e|transfiere|transferir)\b[^.!?\n]{0,60}?\b(?:tarjetas?\s+de\s+regalo|bitcoin|criptomonedas?|western\s+union|moneygram)\b/giu),
    rule('gift-card-codes', /\b(?:env[ií]a|env[ií]e|comparte|comparta|manda)\b[^.!?\n]{0,50}?\b(?:c[oó]digos?|n[uú]meros?|fotos?)\b[^.!?\n]{0,35}?\btarjetas?\s+de\s+regalo\b/giu),
    rule('safe-account', /\b(?:transfiere|transfiera|transferir|mueve|mueva|env[ií]a|env[ií]e)\b[^.!?\n]{0,50}?\b(?:dinero|fondos|ahorros|saldo)\b[^.!?\n]{0,65}?\b(?:cuenta\s+(?:segura|protegida)|proteger(?:los|lo|\s+tu\s+dinero)?)\b/giu),
    rule('fake-check', /\b(?:deposita|deposite|cobra|cobre)\b[^.!?\n]{0,40}?\bcheque\b[\s\S]{0,140}?\b(?:devuelve|devuelva|env[ií]a|env[ií]e|transfiere)\b[^.!?\n]{0,45}?\b(?:diferencia|resto|sobrante|de\s+vuelta)\b/giu),
    rule('advance-fee', /\b(?:paga|pague|deposita|deposite|env[ií]a|env[ií]e)\b[^.!?\n]{0,65}?\b(?:desbloquear|retirar|recibir|reclamar|liberar)\b[^.!?\n]{0,45}?\b(?:ganancias|salario|comisi[oó]n|premio|recompensa)\b/giu),
    rule('task-job', /\b(?:gana|gane|ganar|pagamos|comisi[oó]n|trabajo)\b[^.!?\n]{0,65}?\b(?:(?:dar|dando)\s+(?:me\s+gusta|likes?)\s+a\s+v[ií]deos|calificar\s+productos|tareas\s+de\s+optimizaci[oó]n)\b/giu),
    rule('remote-access', /\b(?:instala|instale|descarga|descargue|permite|permita|habilita|habilite)\b[^.!?\n]{0,45}?\b(?:anydesk|teamviewer|acceso\s+remoto|escritorio\s+remoto)\b/giu),
    rule('investment', /\b(?:ganancias?\s+garantizadas?|rendimientos?\s+garantizados?|inversi[oó]n\s+sin\s+riesgo|duplica\s+tu\s+dinero)\b/giu),
    rule('secrecy', /\b(?:mant[eé]n(?:ga)?\s+(?:esto|lo)\s+(?:en\s+secreto|confidencial)|no\s+(?:se\s+lo\s+digas\s+a\s+nadie|digas\s+nada\s+a\s+nadie|contactes\s+(?:a\s+)?(?:tu|el)\s+banco|hables\s+con\s+tu\s+familia))\b/giu),
    rule('prize', /\b(?:ha(?:s|n)?\s+ganado|ganaste|ha\s+sido\s+seleccionad[oa]\s+(?:como\s+)?ganador\w*|reclam[ae]\s+(?:tu|su)\s+(?:premio|recompensa)|ganador\s+de\s+la\s+loter[ií]a)\b/giu),
    rule('account-threat', /\b(?:cuenta\b[^.!?\n]{0,35}?\b(?:suspendida|bloqueada|cerrada)|(?:suspenderemos|bloquearemos|cerraremos)\s+tu\s+cuenta)\b/giu),
    rule('urgency', /\b(?:urgente(?:mente)?|inmediatamente|de\s+inmediato|act[uú][ae]\s+ahora|pague\s+ahora|[uú]ltimo\s+aviso|(?:en|antes\s+de|dentro\s+de)\s+(?:las\s+pr[oó]ximas\s+)?(?:\d+|dos|una)\s+(?:horas?|minutos?))\b/giu),
    rule('payment', /\b(?:pago\s+(?:pendiente|requerido|vencido)|(?:pendiente|falta)\s+de\s+pago|pag(?:a|ue|ar)\s+(?:la|el|tu|su|ahora|\d)|abon(?:e|a|ar)\s+(?:el|la|su|tu)|tarifa\s+de\s+(?:entrega|reenv[ií]o)|gastos\s+de\s+(?:env[ií]o|gesti[oó]n|aduana)|tasas?\s+de\s+aduanas?)\b/giu),
    rule('adult-solicitation', /\b(?:(?:acompa[nñ]antes?|escorts?)\s+(?:de\s+lujo|vip|independientes?|sexys?|calientes)|citas\s+(?:para\s+adultos|calientes|discretas)|chicas\s+(?:calientes|sexys?)|sexo\s+casual|encuentros\s+(?:sexuales|discretos|casuales))\b/giu),
    rule('login-link', /\b(?:inicia|inicie)\s+sesi[oó]n\b|\b(?:verifica|verifique|confirma|confirme)\s+(?:tu|su)\s+(?:cuenta|identidad)\b/giu),
    rule('toll-payment', /\b(?:peajes?\s+(?:pendientes?|impagados?|vencidos?)|multa\b[^.!?\n]{0,30}?\bpendiente|tasas?\s+de\s+aduanas?|paquete\b[^.!?\n]{0,60}?\b(?:no\s+ha\s+podido\s+ser\s+entregado|retenido|en\s+espera))\b/giu),
  ],
  zh: [
    rule('credentials', /(?:发[送給给]|傳送|发送|發送|提供|分享|告[诉訴]|转发|轉發|回复|回覆)[^。！？.!?\n]{0,40}?(?:密[码碼]|口令|驗證碼|验证码|安全[码碼]|动态码|動態碼|一次性密[码碼]|otp|pin)/giu),
    rule('credentials', /(?:密[码碼]|口令|驗證碼|验证码|安全[码碼]|动态码|動態碼|otp|pin)[^。！？.!?\n]{0,25}?(?:发给|發給|发送给|發送給|提供给|提供給|告[诉訴]|分享给|分享給|转发给|轉發給|回复给|回覆給)/giu),
    rule('credentials-entry', /(?:[输輸]入|[验驗][证證]|[确確][认認])[^。！？.!?\n]{0,30}?(?:密[码碼]|驗證碼|验证码|安全[码碼]|pin)/giu),
    rule('financial-info', /(?:提供|发[送給给]|發送|分享|[输輸]入|更新|填[写寫]|登[记記])[^。！？.!?\n]{0,35}?(?:[银銀]行卡(?:[号號]|信息|資訊|资料|資料)|信用卡(?:[号號]|信息|資訊|资料|資料)|[银銀]行[账帳]戶|银行[账帳]户|身份[证證][号號]|支付[资資]料)/giu),
    rule('unusual-payment', /(?:支付|付款|[转轉][账帳]|[汇匯]款)[^。！？.!?\n]{0,35}?(?:礼品卡|禮品卡|比特[币幣]|加密[货貨][币幣]|西[联聯][汇匯]款)|(?:礼品卡|禮品卡|比特[币幣]|加密[货貨][币幣])[^。！？.!?\n]{0,20}?(?:支付|付款|[转轉][账帳])/giu),
    rule('gift-card-codes', /(?:发[送給给]|發送|提供|分享)[^。！？.!?\n]{0,30}?(?:礼品卡|禮品卡)[^。！？.!?\n]{0,20}?(?:代[码碼]|[卡密碼号號]|照片)/giu),
    rule('safe-account', /(?:[转轉][账帳]|[转轉]移|[汇匯]入|[转轉]入)[^。！？.!?\n]{0,40}?(?:[资資]金|存款|[储儲]蓄|[钱錢]|[余餘][额額])[^。！？.!?\n]{0,40}?(?:安全[账帳][户戶]|保[护護][账帳][户戶]|保[护護](?:你的)?[资資]金)/giu),
    rule('safe-account', /(?:[资資]金|存款|[储儲]蓄|[钱錢]|[余餘][额額])[^。！？.!?\n]{0,20}?(?:[转轉]入|[转轉]移|[汇匯]入)[^。！？.!?\n]{0,25}?(?:安全[账帳][户戶]|保[护護][账帳][户戶])/giu),
    rule('fake-check', /(?:存入|存[进進]|兌現|兑现)[^。！？.!?\n]{0,30}?支票[\s\S]{0,100}?(?:退[还還]|[转轉][账帳]|[汇匯]回)[^。！？.!?\n]{0,30}?(?:差[额額]|剩[余餘]|[余餘]款)/giu),
    rule('advance-fee', /(?:[领領][奖獎]|提[现現]|放款|[领領]取|到[账帳])[^。！？.!?\n]{0,6}?前[^。！？.!?\n]{0,12}?(?:[缴繳][纳納]?|支付|交[纳納]?|[汇匯]|[转轉])[^。！？.!?\n]{0,25}?(?:税|稅|保[证證]金|手[续續][费費]|[费費]用|[押]金)|先[垫墊]付[^。！？.!?\n]{0,8}?返[现現]/giu),
    rule('advance-fee', /(?:支付|付款|充值|交[纳納]|存入)[^。！？.!?\n]{0,40}?(?:解[锁鎖]|提[现現]|[领領]取|[释釋]放)[^。！？.!?\n]{0,30}?(?:佣金|工[资資]|薪水|[奖獎]金|[奖獎]品|收益)/giu),
    rule('task-job', /(?:刷[单單]|[点點][赞讚]|兼[职職])[^。！？.!?\n]{0,45}?(?:佣金|日[赚賺]|日[结結]|返[现現])/giu),
    rule('task-job', /(?:[赚賺]|佣金|收入|有[偿償])[^。！？.!?\n]{0,40}?(?:刷[单單]|[点點][赞讚]|[优優]化任[务務]|[产產]品[评評]分)/giu),
    rule('remote-access', /(?:安装|安裝|下[载載]|允[许許]|[启啟]用)[^。！？.!?\n]{0,30}?(?:anydesk|teamviewer|[远遠]程(?:控制|[访訪][问問]|桌面)|[远遠]端(?:控制|存取))/giu),
    rule('investment', /(?:保[证證](?:[获獲]利|盈利|收益)|(?:稳赚|穩賺)不[赔賠]|[无無][风風][险險]投[资資]|投[资資]翻倍|[资資]金翻倍)/giu),
    rule('secrecy', /(?:不要|[请請]勿|别|別)[^。！？.!?\n]{0,12}?(?:告[诉訴]任何人|[联聯][系繫][银銀]行|[联聯]絡[银銀]行|和家人[说說])|(?:[请請])?(?:保密|保守秘密)/giu),
    rule('prize', /(?:[你您](?:已[经經])?(?:中[奖獎]|[获獲]得[奖獎]品)|[领領]取(?:[你您]的)?[奖獎]品|彩票中[奖獎]|被抽中|幸[运運]用[户戶]|[获獲]得[奖獎]金|中[奖獎]通知)/giu),
    rule('account-threat', /(?:[账帳][户戶]|[账帳][号號]|(?:[医醫]保|社保|[银銀]行|信用)卡)[^。！？.!?\n]{0,25}?(?:[冻凍][结結]|封[锁鎖]|停用|[关關][闭閉]|[锁鎖]定)/giu),
    rule('urgency', /(?:[紧緊]急|立即|马上|馬上|急需|最[后後](?:警告|通知|期限)|今日(?:清零|到期|截止)|即[将將][^。！？.!?\n]{0,6}?(?:清零|到期|失效)|(?:\d+|一|两|兩|二|三|十)[分小][钟時时]?[^。！？.!?\n]{0,3}?(?:[内內]|到期)|\d+\s*(?:小[时時]|分[钟鐘])[内內])/giu),
    rule('payment', /(?:支付[费費]用|支付[运運][费費]|付款失[败敗]|[费費]用逾期|[补補]交[费費]用|[补補]交[运運][费費])/giu),
    rule('boss-request', /我是[^。！？.!?\n,，]{1,6}[总總董][^。！？.!?\n]{0,40}?(?:[开開][会會]|不方便(?:接|打)?[电電][话話]|不方便通[话話])|(?:[开開][会會]|不方便(?:接|打)?[电電][话話])[^。！？.!?\n]{0,30}?(?:[帮幫]我|[帮幫]忙)/giu),
    rule('account-transfer', /(?:[转轉]|[汇匯]|打)[^。！？.!?\n]{0,14}?到(?:[这這]个|[这這]個|以下|指定|我的?新?)[^。！？.!?\n]{0,4}?(?:[账帳][户戶]|[账帳][号號]|卡)|卡[号號][:：]?\s*\d{12,}/giu),
    rule('adult-solicitation', /(?:成人(?:交友|[约約][会會]|[视視][频頻]|直播)|伴[游遊]|外[围圍](?:女|模特)|[约約]炮|一夜情|援交|[楼樓]凤|[楼樓]鳳|包[养養]|同城(?:[约約][会會]|交友|[约約]|速配)|私密[约約][会會]|裸聊|特殊服[务務]|全套服[务務]|[风風][骚騷]|兼[职職]妹)/gu),
    rule('login-link', /(?:登[录錄入]|[验驗][证證](?:你的)?(?:身份|[账帳][户戶])|[确確][认認](?:你的)?[账帳][户戶])/giu),
    rule('toll-payment', /(?:未[缴繳](?:纳|納)?[过過]路[费費]|[过過]路[费費](?:欠[费費]|未付)|[通道]行[费費]欠[费費])/giu),
  ],
};

// Ends a URL at whitespace, CJK punctuation, or an ASCII , ; ! followed by
// non-ASCII text, so internationalized hostnames are skipped but Chinese prose
// glued to a link after punctuation is kept.
const URL_IN_PROSE = /(?:https?:\/\/|hxxps?:\/\/|www\.)(?:[^\s，。！？、；：（）「」『』,;!]|[,;!](?=[!-~]))+/giu;

// Picks Chinese when Han characters outnumber Latin letters, so a message
// pasted with the default English setting still gets Chinese request rules.
export function detectChinese(text) {
  const prose = String(text ?? '').replace(URL_IN_PROSE, '');
  if (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(prose)) return null;
  const han = prose.match(/\p{Script=Han}/gu)?.length ?? 0;
  if (han < 4 || han < (prose.match(/\p{Script=Latin}/gu)?.length ?? 0)) return null;
  const count = chars => [...prose].filter(c => chars.includes(c)).length;
  return count('們這個說會與為時來對發國經帳戶驗證碼請轉資點擊錄門務約遊圍養樓職') > count('们这个说会与为时来对发国经账户验证码请转资点击录门务约游围养楼职') ? 'zh-Hant' : 'zh';
}

export function isLanguageNegated(text, start, code) {
  // Approximate clause-local safeguards, not general language understanding.
  const prefix = text.slice(Math.max(0, start - 100), start).split(/[.!?。！？\n;；]|\b(?:pero|sin embargo)\b|但是|但|不过|不過/iu).at(-1);
  if (code === 'es') return /\b(?:no|nunca|jam[aá]s|evita|evite|no\s+debes)\b[^.!?]{0,65}$|\b(?:estafadores|ejemplo\s+de\s+estafa)\b[^.!?]{0,65}$/iu.test(prefix);
  return /(?:不要|[请請]勿|不[应應]|不能|切勿|永[远遠]不|[绝絕]不|[骗騙]子(?:会|會)|[诈骗詐騙]示例)[^。！？]{0,50}$/u.test(prefix);
}

export function sourceScriptMismatch(text, code) {
  // Avoid a reassuring zero when a clearly different writing system was selected.
  // Strip URLs, which may legitimately have internationalized hostnames.
  const prose = text.replace(URL_IN_PROSE, '');
  if (code === 'en' || code === 'es') return /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Hangul}]{3}/u.test(prose);
  return /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Hangul}]{3}/u.test(prose);
}
