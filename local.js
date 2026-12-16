// Data stays in this browser. Change the developer password here.
const DEV_PASSWORD='alpha2026';
const K='alpha';
const data=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return {}}};
const save=d=>localStorage.setItem(K,JSON.stringify(d));
let notify,auth={currentUser:null};
function set(u){auth.currentUser=u;const d=data();d.session=u;save(d);notify?.(u)}
export const initializeApp=()=>({}),getAuth=()=>auth,getFirestore=()=>({});
export function onAuthStateChanged(a,f){notify=f;a.currentUser=data().session||null;f(a.currentUser)}
export async function signInAnonymously(){set({uid:'me',isAnonymous:true})}
export async function signInWithEmailAndPassword(a,e,p){if(p!==DEV_PASSWORD)throw Error('wrong password');set({uid:'dev',isAnonymous:false})}
export async function signOut(){set(data().users?.me?{uid:'me',isAnonymous:true}:null)}
export const doc=(db,c,id)=>({c,id}),collection=(db,c)=>c,serverTimestamp=()=>({seconds:Date.now()/1000});
export async function getDoc({c,id}){const v=c=='admins'?(id=='dev'?{}:undefined):data()[c]?.[id];return {exists:()=>!!v,data:()=>v}}
export async function getDocs(c){return {docs:Object.entries(data()[c]||{}).map(([id,v])=>({id,data:()=>v}))}}
export async function setDoc({c,id},v){const d=data();(d[c]??={})[id]=v;save(d)}
export async function updateDoc(r,v){await setDoc(r,{...data()[r.c]?.[r.id],...v})}
export async function deleteDoc({c,id}){const d=data();delete d[c]?.[id];save(d)}
export async function addDoc(c,v){await setDoc({c,id:'r'+Date.now()},v)}
