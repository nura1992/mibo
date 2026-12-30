
import {demoAccounts, findAccountByEmail} from './demoAccounts.js'
const AUTH_KEY='mibo:auth'
export function getAuth(){
  try{ const raw=localStorage.getItem(AUTH_KEY); if(raw) return JSON.parse(raw)}catch{}
  return null
}
export function setAuth(acc){ localStorage.setItem(AUTH_KEY, JSON.stringify(acc)); localStorage.setItem('mibo:role', acc.role) }
export function clearAuth(){ localStorage.removeItem(AUTH_KEY); localStorage.removeItem('mibo:role') }
export function login(email,password){
  const acc=findAccountByEmail(email)
  if(!acc) return {ok:false,msg:'Account not found'}
  if(acc.password!==password) return {ok:false,msg:'Invalid password'}
  setAuth(acc)
  return {ok:true,acc}
}
export function loginAs(id){
  const acc=demoAccounts.find(a=>a.id===id)
  if(acc) setAuth(acc)
  return acc
}
export function requireAuth(){
  const a=getAuth()
  if(!a){ location.href='login.html'; return null }
  return a
}
export function logout(){ clearAuth(); location.href='login.html' }
