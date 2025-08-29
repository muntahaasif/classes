let a = 10;
// var b = 20;
const c = 30;
console.log(a);
// console.log(b);
console.log(c);
// ye simple tareeqa hai isme mne bas 3 alag alag keyword use kiye hain ur unhe bas console kia h yahn tak koi  mla nh horha

// ab sabse pehly let ko smjh lety hain 
// let ka use hum variable ko declare krne k lye krty hain
// let ka scope block level hota hai 

if(true){
    let num = 100;
    console.log(num);
}
// ye console mai 100 print hogya qk ye block k andr tha mtlb {} k andr hi define hua wa  h

if(true){
    let str = "muntaha";
}
// console.log(str);

// ab isne erroe de dya bol dya k bhae str tw define hi nh h qk humne str ko block k bahr console krwa dya islye yahn error agya

// ab var ko smjh lety hain
// var ka use bh hum variable ko declare krne k lye krty hain
// var ka scope global hota hai

var yourName = "zubi";
// ye simple var use krke ek variable bnaya jisme mne zubi store krwa dya 
console.log(yourName);
// phr mne console me zubi print krwa dya simple 

if(true){
    var yourName = "zubi";
    console.log("welcome " + yourName);
}

// ab ye mne if k andr var ka use kia or usme zubi store krwa dya ur kha k agr naam zubi ho tw console mai welcome zubi print kr dena
// ye mne block k andr kia h 
// ab yhi same cheez block k bahr krty hain

if(true){
    var secName = "muntaha";
}
console.log("hello! " + secName);
// ab ye mne block k bahr console krwaya tab bh koi error nh aya bilkil thk print hogya qk var ka scope global hota h is lye

// ab const ko smjh lety hain
// const la use bh hum variable ko declare krne k lye krty hain
// const ka scope bh block level hota hai
// const mai hum value ko change nh kr skty 

const fName = "asif";
console.log(fName);
// ye tw bilkul simple tareeqa hogya k humne ek const variable bnaya ur usy console krwa dya 
// ab issy chnge krne ki koshish krty hain
fName = "ahmed";
// tw hme ye eror de dega k bhae const chnge nh hota islye hum const ko reassign nh kr skty



