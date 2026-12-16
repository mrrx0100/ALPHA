import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword as signIn,createUserWithEmailAndPassword as signUp,signOut} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {getFirestore,doc,getDoc,getDocs,setDoc,updateDoc,deleteDoc,addDoc,collection,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {config} from './config.js';
import {answer} from './bot.js';

const GUILDS=['KING','FIRE','ZERO','ECLIPSE','STELLAR','NOVA'];
const RANKS=[['مشرف متدرب','Trainee'],['حامل راية','Flag Bearer'],['حامل بيرق','Banner Bearer'],['ملازم','Lieutenant'],['تشيبوكاي','Shichibukai'],['عميد','Commodore'],['نائب أدميرال','Vice Admiral'],['أدميرال','Admiral']];
let ar=true,user,me,admin=false,tab='profile';
const L=(a,e)=>ar?a:e, $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const opts=(list,sel)=>list.map(([v,t])=>`<option value="${v}" ${v==sel?'selected':''}>${t}</option>`).join('');
const ranks=()=>RANKS.map((r,i)=>[i,L(...r)]);
const box=h=>{$('#view').innerHTML=`<section class="box">${h}</section>`};
const all=async c=>(await getDocs(collection(db,c))).docs.map(d=>({id:d.id,...d.data()}));
const run=f=>async()=>{try{await f()}catch(e){console.error(e);alert(L('تعذّر التنفيذ. تحقق من البيانات.','Failed. Check your details.')+' ('+(e.code||e.message)+')')}};
const click=(s,f)=>$(s).onclick=run(f);
const email=n=>n.includes('@')?n:[...new TextEncoder().encode(n.toLowerCase())].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,60)+'@alpha.app';

const app=initializeApp(config),auth=getAuth(app),db=getFirestore(app);

async function load(){
  me=null;admin=false;$('#news').textContent='';
  if(user){
    admin=(await getDoc(doc(db,'admins',user.uid))).exists();
    me=(await getDoc(doc(db,'users',user.uid))).data();
    const n=(await getDoc(doc(db,'meta','news'))).data();
    if(n?.text)$('#news').textContent='📢 '+n.text;
  }
  render();
}
function render(){
  document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
  $('#title').textContent=L('مملكة ألفا','Alpha Kingdom');
  $('#motto').textContent=L('صناعة المجد تبدأ من هنا','Glory is forged here');
  $('#lang').textContent=L('English','العربية');
  $('#nav').innerHTML='';
  if(!user)return login();
  if(!me&&!admin)return join();
  const tabs=[['profile','ملفي','Profile'],['report','بلاغ','Report'],['ai','المساعد','Assistant'],['contact','الدعم','Support'],['arena','ساحة المجد','Glory Arena'],['info','معلومات','Info']];
  if(admin)tabs.push(['admin','الإدارة','Admin']);
  $('#nav').innerHTML=tabs.map(([k,a,e])=>`<button data-k="${k}" class="${k==tab?'on':''}">${L(a,e)}</button>`).join('');
  document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{tab=b.dataset.k;render()});
  run(views[tab])();
}
function login(){
  box(`<h2>${L('بوابة المملكة','Kingdom Gate')}</h2><input id="n" maxlength="25" placeholder="${L('اللقب','Nickname')}"><input id="pw" type="password" placeholder="${L('كلمة المرور (8 أحرف على الأقل)','Password (8+ characters)')}"><button class="main" id="in">${L('دخول','Sign in')}</button><button id="up">${L('حساب جديد','Create account')}</button>`);
  const go=f=>async()=>{if($('#pw').value.length<8)throw Error('password');await f(auth,email($('#n').value.trim()),$('#pw').value)};
  click('#in',go(signIn));click('#up',go(signUp));
}
function join(){
  box(`<h2>${L('اختر نقابتك','Choose your guild')}</h2><select id="g">${opts(GUILDS.map(g=>[g,g]))}</select><input id="c" type="password" placeholder="${L('رمز النقابة','Guild code')}"><input id="n" maxlength="25" placeholder="${L('لقب الأنمي','Anime nickname')}"><button class="main" id="j">${L('انضم','Join')}</button><button id="out">${L('خروج','Sign out')}</button>`);
  click('#j',async()=>{await setDoc(doc(db,'users',user.uid),{nick:$('#n').value.trim(),guild:$('#g').value,code:$('#c').value,rank:0,balance:0,banned:false});await load()});
  click('#out',()=>signOut(auth));
}
const send=(type,to,text)=>addDoc(collection(db,'reports'),{uid:user.uid,nick:me?.nick||'Mr.X',type,to,text,at:serverTimestamp()});
function form(title,type,choices){
  box(`<h2>${title}</h2><select id="to">${opts(choices)}</select><textarea id="x" rows="5" maxlength="1500" placeholder="${L('اكتب التفاصيل والأدلة','Write the details and evidence')}"></textarea><button class="main" id="s">${L('إرسال','Send')}</button>`);
  click('#s',async()=>{const x=$('#x').value.trim();if(!x)return;await send(type,$('#to').value,x);$('#x').value='';alert(L('تم الإرسال','Sent'))});
}
const views={
  profile(){
    const p=me||{nick:'Mr.X',guild:'—',rank:7,balance:0};
    box(`<h2>${esc(p.nick)}</h2><div class="row">${L('النقابة','Guild')}: ${esc(p.guild)}</div><div class="row">${L('الرتبة','Rank')}: ${L(...RANKS[p.rank])}</div><div class="row">${L('الرصيد الافتراضي','Virtual balance')}: ${Number(p.balance)} 🪙</div><button id="out">${L('خروج','Sign out')}</button>`);
    click('#out',()=>signOut(auth));
  },
  report(){form(L('الإبلاغ عن عضو','Report a member'),'report',[['admin',L('إلى الإدارة','To administration')]])},
  contact(){form(L('تواصل مع الدعم','Contact support'),'support',[['founder',L('المؤسس غوكو','Founder Goku')],['emperor',L('الإمبراطور سايتاما','Emperor Saitama')],['vice',L('نائب الإمبراطور توكا','Vice Emperor Toka')]])},
  ai(){
    box(`<h2>${L('مستشار المملكة','Royal Advisor')}</h2><div id="log"></div><input id="q" placeholder="${L('مثال: ماذا يحدث عند 3 إنذارات؟','e.g. What happens at 3 warnings?')}"><button class="main" id="a">${L('اسأل','Ask')}</button>`);
    click('#a',()=>{const q=$('#q').value.trim();if(!q)return;$('#log').insertAdjacentHTML('beforeend',`<div class="row"><b>${esc(q)}</b>\n${esc(answer(q,ar,me?.rank))}</div>`);$('#q').value=''});
    $('#q').onkeydown=e=>e.key=='Enter'&&$('#a').click();
  },
  async arena(){
    const s=Object.fromEntries((await all('guilds')).map(g=>[g.id,g.points]));
    const top=Math.max(1,...Object.values(s));
    box(`<h2>${L('حرب النقابات','Guild War')}</h2>${[...GUILDS].sort((a,b)=>(s[b]||0)-(s[a]||0)).map(g=>`<div class="row">${g}: ${Number(s[g]||0)}<progress max="${top}" value="${Number(s[g]||0)}" style="width:100%"></progress></div>`).join('')}<h3>${L('طريقك للمجد','Your path')}</h3>${RANKS.map((r,i)=>`<div class="row">${i<(me?.rank??7)?'✅':i==(me?.rank??7)?'👑':'🔒'} ${L(...r)}</div>`).join('')}`);
  },
  info(){box(`<h2>${L('معلومات','Info')}</h2><div class="row">${L('المطوّر','Developer')}: Mr.X</div><div class="row">${L('البريد / الهاتف: غير معروف','Email / phone: unknown')}</div>`)},
  async admin(){
    const [users,reports]=await Promise.all([all('users'),all('reports')]);
    box(`<h2>Mr.X ⚙️</h2><h3>${L('الإعلان والنقابات','News and guilds')}</h3><input id="nw" placeholder="${L('إعلان','Announcement')}"><button id="ns">${L('نشر','Publish')}</button><select id="g">${opts(GUILDS.map(g=>[g,g]))}</select><input id="c" placeholder="${L('رمز جديد','New code')}"><input id="pt" type="number" placeholder="${L('النقاط','Points')}"><button id="gs">${L('حفظ','Save')}</button>
    <h3>${L('الأعضاء','Members')}</h3>${users.map(u=>`<details class="row" data-u="${u.id}"><summary>${esc(u.nick)} (${esc(u.guild)})</summary><input name="nick" value="${esc(u.nick)}"><select name="guild">${opts(GUILDS.map(g=>[g,g]),u.guild)}</select><select name="rank">${opts(ranks(),u.rank)}</select><input name="balance" type="number" value="${Number(u.balance)}"><label><input name="banned" type="checkbox" style="width:auto" ${u.banned?'checked':''}> ${L('محظور','Banned')}</label><button class="save">${L('حفظ','Save')}</button><button class="del">${L('حذف','Delete')}</button></details>`).join('')}
    <h3>${L('البلاغات والرسائل','Reports and messages')}</h3>${reports.sort((a,b)=>b.at?.seconds-a.at?.seconds).map(r=>`<div class="row">${esc(r.type)} → ${esc(r.to)} | ${esc(r.nick)}\n${esc(r.text)}<button data-r="${r.id}">${L('حذف','Delete')}</button></div>`).join('')}`);
    click('#ns',async()=>{await setDoc(doc(db,'meta','news'),{text:$('#nw').value});await load()});
    click('#gs',async()=>{const g=$('#g').value;if($('#c').value)await setDoc(doc(db,'codes',g),{code:$('#c').value});if($('#pt').value)await setDoc(doc(db,'guilds',g),{points:+$('#pt').value});alert('✓')});
    document.querySelectorAll('[data-u]').forEach(d=>{
      const ref=doc(db,'users',d.dataset.u),v=n=>d.querySelector(`[name=${n}]`);
      d.querySelector('.save').onclick=run(async()=>{await updateDoc(ref,{nick:v('nick').value,guild:v('guild').value,rank:+v('rank').value,balance:+v('balance').value,banned:v('banned').checked});alert('✓')});
      d.querySelector('.del').onclick=run(async()=>{if(confirm('?')){await deleteDoc(ref);render()}});
    });
    document.querySelectorAll('[data-r]').forEach(b=>b.onclick=run(async()=>{await deleteDoc(doc(db,'reports',b.dataset.r));render()}));
  }
};
$('#lang').onclick=()=>{ar=!ar;render()};
onAuthStateChanged(auth,u=>{user=u;tab='profile';run(load)()});
