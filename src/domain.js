import {brand, services} from './config.js';
export const id = () => globalThis.crypto?.randomUUID?.() || Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
export const money = n => Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
export function addDays(date,n) { const d=new Date(`${date}T12:00:00`); d.setDate(d.getDate()+n); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export const dateText = d => new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'short'});
export const fullDate = d => new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
export function priceFor(service,date,end) {const s=services.find(s=>s.id===service);if(!s)throw Error('Serviço inválido.'); return s.price*(service==='hotel'?Math.round((new Date(end+'T12:00:00')-new Date(date+'T12:00:00'))/86400000):1);}
export function validateBooking(b,state,{ignoreId=null}={}) {
 const s=services.find(s=>s.id===b.service);if(!s)throw Error('Escolha um serviço.');
 if(!state.pets.some(p=>p.id===b.petId&&p.clientId===b.clientId))throw Error('Selecione um pet deste cliente.');
 if(!b.date||b.date<today())throw Error('Escolha uma data a partir de hoje.');
 if(b.service==='hotel'&&(!b.end||b.end<=b.date))throw Error('A saída deve ser posterior à entrada.');
 if(!brand.hours.some(h=>`${String(h).padStart(2,'0')}:00`===b.time))throw Error('Escolha um horário de atendimento.');
 const booked=state.bookings.filter(x=>x.id!==ignoreId&&!['cancelled','done'].includes(x.status));
 // Hotel usa intervalo [entrada, saída): a vaga é liberada no dia da saída.
 if(b.service==='hotel') {
  for(let day=b.date;day<b.end;day=addDays(day,1)) {
   if(booked.filter(x=>x.service==='hotel'&&x.date<=day&&x.end>day).length>=state.settings.hotelCapacity)throw Error('Hotel sem vagas em uma das datas selecionadas.');
  }
 } else if(b.service==='creche') {
  if(booked.filter(x=>x.service==='creche'&&x.date===b.date).length>=state.settings.daycareCapacity)throw Error('Creche sem vagas nessa data.');
 } else {
  if(booked.some(x=>x.service===b.service&&x.date===b.date&&x.time===b.time))throw Error('Esse horário já está reservado. Escolha outro.');
 }
 if(booked.some(x=>x.petId===b.petId&&x.service===b.service&&x.date===b.date&&x.time===b.time))throw Error('Já existe uma solicitação igual para esse pet.');
 return true;
}
export function recordPayment(entry,amount,method) {
 amount=Math.round(Number(amount)*100)/100;
 const paid=entry.payments.reduce((sum,p)=>sum+p.amount,0);
 if(!Number.isFinite(amount)||amount<=0||amount>Math.round((entry.amount-paid)*100)/100)throw Error('Informe um valor positivo até o saldo pendente.');
 return {...entry,payments:[...entry.payments,{id:id(),amount,method,date:today()}]};
}
export const paid = e => e.payments.reduce((n,p)=>n+p.amount,0);
export const balance = e => Math.max(0,Math.round((e.amount-paid(e))*100)/100);
export function financeSummary(entries,month) {
 const list=entries.filter(e=>e.due.startsWith(month));
 const movements=entries.flatMap(e=>e.payments.filter(p=>p.date.startsWith(month)).map(p=>({...p,type:e.type})));
 const income=movements.filter(p=>p.type==='income').reduce((n,p)=>n+p.amount,0);
 const expense=movements.filter(p=>p.type==='expense').reduce((n,p)=>n+p.amount,0);
 return {income,expense,result:income-expense,receivable:list.filter(e=>e.type==='income').reduce((n,e)=>n+balance(e),0),payable:list.filter(e=>e.type==='expense').reduce((n,e)=>n+balance(e),0)};
}
