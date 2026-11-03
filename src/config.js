// Personalização comercial: todos os valores abaixo são demonstrativos.
export const brand = {
  name: 'Pet’s', tagline: 'Pet Shop • Creche • Hotel', slogan: 'Mais cuidado. Mais momentos juntos.',
  primary: '#F2AA20', ink: '#481F22', cream: '#FFF8EE',
  hours: [8, 9, 10, 11, 13, 14, 15, 16, 17], daycareCapacity: 8, hotelCapacity: 5,
  demoClient: {email:'cliente@pets.demo', password:'pets123'},
  demoAdmin: {email:'admin@pets.demo', password:'admin123'},
};
export const services = [
 {id:'banho', name:'Banho & carinho', label:'Banho e tosa', icon:'bath', price:75, duration:60, color:'peach', description:'Um cuidado especial para sair cheiroso e feliz.'},
 {id:'creche', name:'Um dia de diversão', label:'Creche', icon:'sun', price:65, duration:540, color:'mint', description:'Brincadeiras, companhia e um dia bem aproveitado.'},
 {id:'hotel', name:'Uma estadia feliz', label:'Hotel', icon:'moon', price:110, duration:1440, color:'lilac', description:'Acolhimento e carinho enquanto você estiver fora.'},
 {id:'consulta', name:'Saúde em dia', label:'Consulta', icon:'heart', price:150, duration:60, color:'butter', description:'Solicite atendimento para cuidar do seu melhor amigo.'}
];
export const staff = [{id:'ana',name:'Ana • banho e tosa',services:['banho']},{id:'bia',name:'Bia • creche e hotel',services:['creche','hotel']},{id:'leo',name:'Dr. Leo • veterinário',services:['consulta']}];
export const statuses = {pending:'Aguardando confirmação',confirmed:'Confirmado',active:'Em atendimento',done:'Concluído',cancelled:'Cancelado'};
