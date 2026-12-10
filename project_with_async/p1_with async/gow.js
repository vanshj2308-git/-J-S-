let start= document.querySelector('#start');

let stop = document.querySelector('#stop');
function randomcolour(){
    const hex ='0123456789ABCDEF'
    let bcolour='#';
    for (let index = 0; index < 6; index++) {
        bcolour+=hex[Math.floor(Math.random()*16)];
        
    }
    return bcolour;
}
function setcolor(){
    document.body.style.backgroundColor=randomcolour();
}
 let tostop
function yeh(){
  tostop=setInterval(setcolor,500);}
start.addEventListener('click',yeh);

function nope(){
    clearInterval(tostop)
    tostop=null;
    

}
stop.addEventListener('click',nope);

