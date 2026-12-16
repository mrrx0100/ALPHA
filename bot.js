const KB=[
 ['انذار تحذير عقوبه طرد كتم warning ban mute punish kick','3 إنذارات: طرد 24 ساعة أو كتم. 6: طرد مؤبد. طردان مؤقتان: مؤبد. تسقط الإنذارات بعد 3 أيام دون مخالفة.','3 warnings: 24h ban or mute. 6: permanent ban. Two temporary bans: permanent. Warnings expire after 3 clean days.'],
 ['قوانين قانون ممنوع مخالفه سبام عنصريه تنمر سياسه دين ملصق rule law forbidden spam racism bully politic religion sticker gif','ممنوع: السبام، العنصرية، التنمر، الخلافات السياسية والدينية، الملصقات وGIF المخالفة، الصوتيات المزعجة.','Forbidden: spam, racism, bullying, political or religious disputes, rule-breaking stickers/GIFs, annoying audio.'],
 ['ترقيه ترقيات رتبه رتب promot rank','السلم: مشرف متدرب، حامل راية، حامل بيرق، ملازم، تشيبوكاي، عميد، نائب أدميرال، أدميرال. أول ترقية تُنظر عند نحو 200 رسالة، والسلوك والنشاط مهمان.','Ladder: Trainee, Flag Bearer, Banner Bearer, Lieutenant, Shichibukai, Commodore, Vice Admiral, Admiral. First promotion is considered around 200 messages; conduct matters too.'],
 ['مؤسس امبراطور نائب قائد قياده غوكو سايتاما توكا founder emperor leader vice goku saitama toka','المؤسس: غوكو. الإمبراطور: سايتاما. نائب الإمبراطور: توكا.','Founder: Goku. Emperor: Saitama. Vice Emperor: Toka.'],
 ['ماركيز شكوي نزاع اساءه marquis complaint dispute abuse','الماركيز إيساغي ونوابه (غوكو بلاك، مادارا، كاكاشي) يستقبلون الشكاوى مع الأدلة. يمكنك أيضا استخدام قسم البلاغ.','Marquis Isagi and deputies (Goku Black, Madara, Kakashi) take complaints with evidence. You can also use the Report section.'],
 ['نقابه نقابات guild king fire zero eclipse stellar nova','النقابات: KING, FIRE, ZERO, ECLIPSE, STELLAR, NOVA. الهدف الأول 50 عضوا في FIRE وKING.','Guilds: KING, FIRE, ZERO, ECLIPSE, STELLAR, NOVA. First goal: 50 members in FIRE and KING.'],
 ['انضم استقبال جديد join welcome new','الاستقبال: ترحيب، اختيار اللقب، مراجعة وصف المجموعة، ثم: جاي من طرف مين؟ لا رتبة إدارية بمجرد الدخول.','Welcome steps: greeting, nickname, group description, then who invited you. Joining gives no admin rank.']
];
const norm=s=>s.toLowerCase().replace(/[\u064B-\u065F]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
export function answer(q,ar,rank){
  const t=norm(q),n=+(t.match(/\d+/)||[])[0];
  if(n&&/انذار|تحذير|warn/.test(t))return n>=6?(ar?'طرد مؤبد.':'Permanent ban.'):n>=3?(ar?`طرد 24 ساعة أو كتم. يتبقى ${6-n} للمؤبد.`:`24h ban or mute. ${6-n} more means permanent.`):(ar?`يتبقى ${3-n} للعقوبة المؤقتة.`:`${3-n} more before a temporary penalty.`);
  const hits=KB.map(k=>({k,s:k[0].split(' ').filter(w=>t.includes(w)).length})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,2);
  if(!hits.length)return ar?'لا أملك قاعدة مؤكدة لهذا. تواصل مع الدعم.':'I have no confirmed rule for that. Please contact support.';
  return hits.map(x=>x.k[ar?1:2]).join('\n');
}
