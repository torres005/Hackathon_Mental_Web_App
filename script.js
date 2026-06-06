
function saveData(){
let sleep=Number(document.getElementById('sleep').value)||0;
let study=Number(document.getElementById('study').value)||0;
let energy=Number(document.getElementById('energy').value)||0;
let stress=0;
if(sleep<6) stress+=3;
if(study>8) stress+=2;
if(energy<5) stress+=3;
let tips=['Take short breaks','Practice deep breathing','Stay hydrated','Sleep 7-8 hours'];
document.getElementById('result').innerHTML='Stress Score: '+stress+'/10<br>'+tips.join('<br>');
}
function startGame(){
let n=Math.floor(Math.random()*10)+1;
let g=prompt('Guess number 1-10');
document.getElementById('game').innerHTML=(Number(g)===n)?'Correct!':'Number was '+n;
}
function breathing(){
let s=30; let e=document.getElementById('breath');
let t=setInterval(()=>{e.innerText='Breathing exercise '+s+' sec'; s--; if(s<0){clearInterval(t);e.innerText='Completed';}},1000);
}
