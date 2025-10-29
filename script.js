let hands=document.getElementsByTagName('img')
let hour=new Date().getHours()
let minute=new Date().getMinutes()
let seconds=new Date().getSeconds()
hands[2].style.transform=`rotate(${seconds*6}deg)`
hands[1].style.transform=`rotate(${minute*6}deg)`
hands[0].style.transform=`rotate(${(hour*30) + (minute*0.5)}deg)`
setInterval(()=>{
    seconds=seconds+1
    minute=minute+0.0167
    hour=hour+0.000278
    hands[2].style.transform=`rotate(${seconds*6}deg)`
    hands[1].style.transform=`rotate(${minute*6}deg)`
    hands[0].style.transform=`rotate(${(hour*30) + (minute*0.5)}deg)`

},990)