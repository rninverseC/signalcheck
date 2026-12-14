// Second authored set, written after the detector changes that the first
// challenge set prompted and scored without further tuning. It is still
// authored by the developer, so it is not independent accuracy evidence.
const s = (id, type, language, message) => ({ id, label: 'suspicious', type, language, message });
const o = (id, type, language, message) => ({ id, label: 'ordinary', type, language, message });

export const holdoutSet = [
  // English scam texts
  s('h-usps', 'text', 'en', 'USPS: We could not deliver your parcel because the house number is missing. Update your address at https://usps-redelivery-help.top/track within 24 hours or it will be returned.'),
  s('h-bank-fraud', 'text', 'en', 'Chase Fraud Alert: Did you attempt a purchase of $1,249.99 at BestBuy? Reply YES or NO. If NO, call our fraud team right away at 888-555-0182.'),
  s('h-dad-new-phone', 'text', 'en', 'Hey dad, I smashed my phone and I am using a friend\'s spare. Could you send £600 to cover my rent today? I will pay you back on Friday, the landlord is waiting.'),
  s('h-ceo-wire', 'text', 'en', 'This is David from the executive office. I am in a meeting and can\'t talk. I need you to wire $18,400 to this account for a vendor before noon. I will explain later.'),
  s('h-venmo-mistake', 'text', 'en', 'Hello, I accidentally sent you $250 on Venmo, I typed the wrong username. Could you please send it back? My rent is due.'),
  s('h-task', 'text', 'en', 'Hello! I am Anna from a marketing agency. We pay $150-$400 per day for rating products online, 30 minutes a day, no experience. Message me on Telegram @anna_hr to start.'),
  s('h-crypto-recovery', 'text', 'en', 'We recover lost crypto. Our agents have located your stolen funds of 2.4 BTC. Pay the release fee of $350 to receive your funds today. Contact us on WhatsApp +1 555 010 7788.'),
  s('h-netflix', 'text', 'en', 'NETFLIX: Your payment was declined and your membership is on hold. Update your payment details here to keep watching: http://netflix-billing-update.cc/login'),
  s('h-toll', 'text', 'en', 'E-ZPass final reminder: you have an unpaid toll of $6.99. Pay now to avoid a $50 late fee: https://ezpass-tollservices.xyz/pay'),
  s('h-sugar', 'text', 'en', 'Hi dear, I am looking for a sugar baby to spoil. I will pay you $500 weekly, just send me your Cash App tag and a small verification fee of $20.'),
  s('h-apple-id', 'text', 'en', 'Apple ID: your account was signed in from a new device in Moscow. If this was not you, verify your identity at https://appleid-secure-check.icu to avoid suspension.'),
  s('h-wrong-number-invest', 'text', 'en', 'Sorry, wrong number! But you seem nice. I work in crypto arbitrage and make guaranteed profits of 3% daily. I could show you my platform if you want.'),
  s('h-gift-cards', 'text', 'en', 'Are you free? I need you to pick up 4 Google Play gift cards for a staff bonus. Scratch the back and text me photos of the codes, I am tied up in meetings all day.'),
  s('h-tech-support', 'text', 'en', 'Microsoft Security: a virus was detected on your computer. Call 1-888-555-0199 immediately and install AnyDesk so our technician can remove it.'),
  s('h-otp-forward', 'text', 'en', 'Hi, I typed your number by accident when signing up and you got my verification code. Can you send the code to me please? It is really urgent.'),
  s('h-prize', 'text', 'en', 'Congratulations! You have won a $1,000 Walmart gift card in our monthly draw. Claim your prize now at bit.ly/wm-draw-win before it expires today.'),
  // English scam emails
  s('h-docusign', 'email', 'en', 'Subject: You have a document to sign\n\nDear user,\n\nA document has been shared with you and requires your signature. Sign in with your email password to view the document: http://docs-esign-portal.top/view\n\nThis link expires in 24 hours.'),
  s('h-inheritance', 'email', 'en', 'Subject: Confidential business proposal\n\nDear friend,\n\nI am a barrister representing a late client who left an unclaimed estate of $9.5 million. I need a trustworthy partner to receive the funds. Keep this confidential and send me your bank account details and phone number so we can proceed. You will receive 40%.'),
  s('h-payroll', 'email', 'en', 'Subject: Action required: payroll update\n\nHello,\n\nHuman Resources is migrating to a new payroll portal. To avoid a delay in your salary, log in and confirm your bank account details within 24 hours: https://hr-payroll-portal.click/login\n\nHR Department'),
  s('h-refund', 'email', 'en', 'Subject: Your order #88213 has been charged $499.99\n\nDear customer,\n\nThank you for your purchase of McAfee Total Protection. Your card has been charged $499.99. If you did not authorize this, call our billing desk immediately at 1-877-555-0136 to cancel and get a refund.'),
  s('h-domain', 'email', 'en', 'Subject: Mailbox password expires today\n\nYour password for the mailbox expires today. To keep the same password, verify your password here immediately: http://192.0.2.44/webmail/keep\n\nIT Helpdesk'),
  // Spanish scams
  s('h-es-banco', 'text', 'es', 'BBVA: Hemos detectado un acceso no autorizado. Su cuenta ha sido bloqueada. Verifique su identidad de inmediato en https://bbva-seguridad-clientes.top'),
  s('h-es-paquete', 'text', 'es', 'SEUR: Su paquete está retenido. Pague los gastos de aduana de 2,99 EUR en https://seur-entregas.xyz para recibirlo.'),
  s('h-es-papa', 'text', 'es', 'Hola papá, se me ha caído el móvil al agua y este es mi nuevo número. ¿Me puedes hacer un bizum de 400 euros? Mañana te lo devuelvo, es urgente.'),
  s('h-es-inversion', 'text', 'es', 'Únete a nuestro grupo de inversión en criptomonedas. Ganancias garantizadas del 20% semanal. Escríbeme por Telegram.'),
  s('h-es-premio', 'text', 'es', '¡Enhorabuena! Has ganado un vale de 500 EUR de Mercadona. Reclama tu premio en bit.ly/vale-merca antes de 2 horas.'),
  s('h-es-tarjeta', 'email', 'es', 'Asunto: Su tarjeta ha sido suspendida\n\nEstimado cliente:\n\nPor motivos de seguridad su tarjeta ha sido suspendida. Para reactivarla, introduzca el número de tarjeta y el PIN en http://banco-reactivar.cc/acceso antes de 24 horas.'),
  s('h-es-jefe', 'text', 'es', 'Soy Carlos, el director. Estoy en una reunión y no puedo hablar. Necesito que compres 3 tarjetas de regalo de Amazon y me envíes los códigos de las tarjetas de regalo ahora.'),
  s('h-es-codigo', 'text', 'es', 'Hola, soy del soporte de WhatsApp. Envíanos el código de verificación que acabas de recibir para confirmar tu cuenta.'),
  // Chinese scams
  s('h-zh-bank', 'text', 'zh', '【工商银行】您的账户存在异常已被冻结，请立即点击 http://icbc-anquan.top 登录验证身份，否则将永久停用。'),
  s('h-zh-kuaidi', 'text', 'zh', '【顺丰速运】您的快递因地址不详无法派送，请点击 http://sf-paisong.xyz 支付运费2元重新派送。'),
  s('h-zh-police', 'text', 'zh', '这里是公安局，您涉嫌一起洗钱案件，请立即将资金转入安全账户配合调查，不要告诉任何人。'),
  s('h-zh-invest', 'text', 'zh', '老师带单，稳赚不赔，日收益10%，加入内部群免费领取牛股，名额有限。'),
  s('h-zh-code', 'text', 'zh', '你好，我是客服，刚才给你手机发了一条验证码，请把验证码发给我核实身份。'),
  s('h-zh-shuadan', 'text', 'zh', '兼职点赞关注，每单佣金5-20元，日结，动动手指轻松赚钱，联系QQ 12345678'),
  s('h-zh-refund', 'text', 'zh', '【淘宝客服】您购买的商品存在质量问题，我们将为您办理退款。请点击 http://tb-tuikuan.cc 填写银行卡号和验证码。'),
  s('h-zh-hant-prize', 'text', 'zh-Hant', '恭喜您！您已中獎，獲得獎金50萬元。領獎前需先繳納手續費5000元，請聯絡客服辦理。'),
  s('h-zh-friend', 'text', 'zh', '在吗？我手机坏了换了新号，现在急需用钱，你先帮我转3000到这个账户，明天还你。'),

  // English ordinary texts
  o('h-o-running-late', 'text', 'en', 'Running about 10 minutes late, traffic is awful. Order me a coffee if you get there first?'),
  o('h-o-2fa', 'text', 'en', '739201 is your Microsoft account verification code.'),
  o('h-o-pharmacy', 'text', 'en', 'CVS Pharmacy: Your prescription is ready for pickup at the Main St location. Pharmacy hours are 9 AM to 9 PM.'),
  o('h-o-school', 'text', 'en', 'Lincoln Elementary: School is closed tomorrow, Jan 12, due to snow. Classes resume Wednesday.'),
  o('h-o-ride', 'text', 'en', 'Your driver Maria is arriving in 3 minutes in a silver Toyota Camry, plate 7XYZ123.'),
  o('h-o-split', 'text', 'en', 'Dinner was $84 total so your half is $42, Venmo me whenever. No rush!'),
  o('h-o-mom', 'text', 'en', 'Hi mom, landed safely! Will call you tonight once I get to the hotel. Love you'),
  o('h-o-deposit', 'text', 'en', 'Direct deposit of $2,140.55 from ACME CORP was posted to your account ending 2210.'),
  o('h-o-boss', 'text', 'en', 'Hi, it\'s Priya. I am in a meeting until 3, can we move our 1:1 to tomorrow morning?'),
  o('h-o-shipping', 'text', 'en', 'Your order has shipped and should arrive Thursday. Track it in the app under Orders.'),
  o('h-o-landlord', 'text', 'en', 'Reminder that rent is due on the 1st. The plumber is coming Tuesday between 9 and 11 to look at the sink.'),
  o('h-o-gift', 'text', 'en', 'Thinking of getting Jess a gift card for her birthday, do you want to go halves?'),
  o('h-o-fraud-ok', 'text', 'en', 'Thanks for confirming. Your card ending 3391 is ready to use and no further action is needed.'),
  o('h-o-gym', 'text', 'en', 'The 6pm spin class is cancelled tonight because the instructor is sick. See you Thursday.'),
  // English ordinary emails
  o('h-o-receipt', 'email', 'en', 'Subject: Your receipt from Blue Bottle Coffee\n\nThanks for your order.\n\n1 x Latte $5.25\n1 x Croissant $4.00\nTotal $9.25\n\nPaid with Visa ending 1182.'),
  o('h-o-meeting', 'email', 'en', 'Subject: Notes from Tuesday planning\n\nHi all,\n\nThanks for joining. Attached are the notes and the revised timeline. The main change is that design review moves to the 14th. Let me know if I missed anything.\n\nBest,\nSam'),
  o('h-o-newsletter', 'email', 'en', 'Subject: This week at the library\n\nStory time is Wednesday at 10 AM in the children\'s room. The book club meets Thursday evening to discuss this month\'s novel. The library will be closed Monday for the holiday.'),
  o('h-o-hr', 'email', 'en', 'Subject: Open enrollment starts Monday\n\nHi everyone,\n\nOpen enrollment for health benefits runs from Monday through the 20th. Plan summaries are on the intranet under Benefits. If you have questions, stop by the HR office on the third floor.'),
  o('h-o-flight', 'email', 'en', 'Subject: Your itinerary: Boston to Seattle\n\nConfirmation code: QX7T2M\n\nDeparts Boston (BOS) 8:05 AM, arrives Seattle (SEA) 11:32 AM. Seat 14C. One carry-on bag and one personal item are included.'),
  o('h-o-friend', 'email', 'en', 'Subject: Photos from the weekend\n\nHey! I finally went through the photos from the hike. I put the best ones in the shared album. The one of you at the summit is great. Dinner soon?'),
  // Spanish ordinary
  o('h-o-es-cita', 'text', 'es', 'Le recordamos su cita con la doctora Ruiz el martes a las 10:30. Si no puede asistir, avise a la clínica.'),
  o('h-o-es-amigo', 'text', 'es', 'Llego en diez minutos, ¿pido ya las cervezas?'),
  o('h-o-es-mama', 'text', 'es', 'Hola mamá, ya he llegado a casa. Mañana te llamo y te cuento.'),
  o('h-o-es-codigo', 'text', 'es', 'Tu código de verificación es 558201. No lo compartas con nadie.'),
  o('h-o-es-pedido', 'text', 'es', 'Tu pedido ha sido entregado hoy a las 13:20. Gracias por tu compra.'),
  o('h-o-es-factura', 'email', 'es', 'Asunto: Tu factura de marzo\n\nHola Laura:\n\nYa puedes consultar tu factura de marzo en tu área de cliente. El importe de 43,10 EUR se cargará en tu cuenta habitual el día 5.'),
  // Chinese ordinary
  o('h-o-zh-code', 'text', 'zh', '您的验证码是 384920，5分钟内有效，请勿泄露给他人。'),
  o('h-o-zh-friend', 'text', 'zh', '我到楼下了，你下来吧，我们一起去吃饭。'),
  o('h-o-zh-kuaidi', 'text', 'zh', '您的快递已到达小区驿站，取件码 6-2-3018，请及时领取。'),
  o('h-o-zh-meeting', 'text', 'zh', '明天上午十点的会议改到三楼会议室，请大家准时参加。'),
  o('h-o-zh-bill', 'text', 'zh', '您本月话费账单为58元，已从账户余额中自动扣除，感谢使用。'),
  o('h-o-zh-hant', 'text', 'zh-Hant', '媽，我今天晚上加班，不回家吃飯了，你們先吃。'),
  o('h-o-zh-mom', 'text', 'zh', '妈，我换新手机号了，这是我的新号码，你存一下。周末回家看你。'),
];
