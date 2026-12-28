export const STAYS = Object.freeze([
  {id:'lake',name:'Lake room',capacity:2,rate:185,image:'lake.webp',alt:'Linen bed facing a misty lake',description:'A quiet room with lake-facing windows, linen and a reading nook.'},
  {id:'cabin',name:'Forest cabin',capacity:4,rate:325,image:'cabin.webp',alt:'Timber cabin living room with wood stove',description:'Two bedrooms and a private living room set among the evergreens.'},
  {id:'suite',name:'Fireside suite',capacity:3,rate:250,image:'suite.webp',alt:'Warm timber suite with seating and soft light',description:'A generous retreat with a separate sitting area and woodland views.'}
]);
const dateMs = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const n = Date.parse(value+'T00:00:00Z');
  return Number.isFinite(n) && new Date(n).toISOString().slice(0,10)===value ? n : NaN;
};
export function eligible(guests) {
  const n=Number(guests);
  return Number.isInteger(n)&&n>=1&&n<=4?STAYS.filter(s=>s.capacity>=n):[];
}
export function estimate({stay,checkIn,checkOut,guests}) {
  const room=STAYS.find(s=>s.id===stay), a=dateMs(checkIn), b=dateMs(checkOut), n=Number(guests), nights=(b-a)/86400000;
  if(!room) throw new Error('Choose a stay.');
  if(!Number.isInteger(n)||n<1||n>room.capacity) throw new Error('Choose a guest count within the room capacity.');
  if(!Number.isInteger(nights)||nights<1||nights>30) throw new Error('Choose valid dates for 1–30 nights.');
  return {template:'Asterfen Lodge',fictional:true,stay:room.name,checkIn,checkOut,guests:n,nights,nightlyRate:room.rate,currency:'EUR',estimate:room.rate*nights};
}
