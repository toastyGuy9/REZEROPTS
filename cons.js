let meow="";
function ychar(){
  let yippe = localStorage.getItem("winner");

  if (yippe == "Emilia") {
      document.getElementById("i3").src ="emi.webp";
      document.getElementById("er").innerHTML="Emilia! "
  }
  else if (yippe == "Ram") {
    document.getElementById("er").innerHTML="Ram! <br> Fanart by pockurin_ddfyrn9"
    document.getElementById("i3").src ="fan_art___ram_by_pockurin_ddfyrn9-fullview.jpg";
}
else if(yippe=="Otto"){
  document.getElementById("i3").src ="Otto.webp";
}
else if(yippe="Elsa"){
  document.getElementById("er").innerHTML="Elsa! <br> Fanart by illydna on tumblr "
  document.getElementById("i3").src ="illydna.jpg";

}
else if(yippe="Sub"){
  document.getElementById("er").innerHTML="Subaru! <br> Fanart by @rb_crr"
  document.getElementById("i3").src ="rbbr.jpg";

}else if(yippe="Ros"){
  document.getElementById("i3").src ="ros.jpg";

}else if(yippe="Pri"){
  document.getElementById("er").innerHTML="Pricilla! <br> Fanart by @tambourine_6010 "
  document.getElementById("i3").src ="prios.jpg";

}else if(yippe="Echi"){
  document.getElementById("er").innerHTML="Echina! <br> Fanart by HaruSabin"
  document.getElementById("i3").src ="summo.webp";

}else if(yippe="Bea"){
  document.getElementById("i3").src ="bea.webp";

}else if(yippe="Garf"){
  document.getElementById("i3").src ="garf.jpg";

}


}
    


function verif() {
  let d1 = document.getElementsByName("r1");
  let d2 = document.getElementsByName("r2");
  let d3 = document.getElementsByName("r3");
  let d4 = document.getElementsByName("r4");
  let d5= document.getElementsByName("r5");
  
  let d6 = document.getElementsByName("r6");
  let d7 = document.getElementsByName("r7");
  let d8 = document.getElementsByName("r8");
  let d9 = document.getElementsByName("r9");
  let d10 = document.getElementsByName("r10");
  let d11 = document.getElementsByName("r11");
  let d12 = document.getElementsByName("r12");
  let d13 = document.getElementsByName("r13");
let d14 = document.getElementsByName("r14");
let d15 = document.getElementsByName("r15");
let d16 = document.getElementsByName("r16");
  let emi=0
  let sub=0
  let Pri=0
  let Otto=0
  let Ram=0
  let Ros=0
  let Garf=0
  let Elsa=0
  let Echi=0
  let Bea=0
  if (v1(d1)) {
    document.getElementById('pp').innerHTML="Question number 1"
    return false;
  }
  
  else if (v1(d2)) {
    document.getElementById('pp').innerHTML="Question number 2"
    return false;
  }
  else if (v1(d3)) {
    document.getElementById('pp').innerHTML="Question number 3"
    return false;
  }
  else if (v1(d4)) {
    document.getElementById('pp').innerHTML="Question number 4"
    return false;
  }
  else if (v1(d5)) {
    document.getElementById('pp').innerHTML="Question number 5"
    return false;
  }
  else if (v1(d6)) {
    document.getElementById('pp').innerHTML="Question number 6"
    return false;
  }
  else if (v1(d7)) {
    document.getElementById('pp').innerHTML="Question number 7"
    return false;
  }
  else if (v1(d8)) {
    document.getElementById('pp').innerHTML="Question number 8"
    return false;
  }
  else if (v1(d9)) {
    document.getElementById('pp').innerHTML="Question number 9"
    return false;
  }
  else if (v1(d10)) {
    document.getElementById('pp').innerHTML="Question number 10"
    return false;
  }
  else if (v1(d11)) {
    document.getElementById('pp').innerHTML="Question number 11"
    return false;
  }
  else if (v1(d12)) {
    document.getElementById('pp').innerHTML="Question number 12"
    return false;
  }else if (v1(d13)) {
    document.getElementById('pp').innerHTML="Question number 13"
    return false;
  }else if (v1(d14)) {
    document.getElementById('pp').innerHTML="Question number 14"
    return false;
  }else if (v1(d15)) {
    document.getElementById('pp').innerHTML="Question number 15"
    return false;
  }else if (v1(d16)) {
    document.getElementById('pp').innerHTML="Question number 16"
    return false;
  }
  else{
    document.getElementById('pp').innerHTML="Wait..."
  }
  //**Emilia */
  emi=emt(d1,emi)
  emi=emt(d2,emi)
  emi=emt(d3,emi)
  emi=emt(d4,emi)
  emi=emt(d5,emi)
  emi=emt(d6,emi)
  emi=emt(d7,emi)
  emi=emt(d8,emi)
  emi=emt(d9,emi)
  emi=emt(d10,emi)
  emi=emt(d11,emi)
  emi=emt(d12,emi)
  //**sub */
  sub=suba(d1,sub)
  sub=suba(d2,sub)
  sub=suba(d3,sub)
  sub=suba(d4,sub)
  sub=suba(d5,sub)
  sub=suba(d6,sub)
  sub=suba(d7,sub)
  sub=suba(d8,sub)
  sub=suba(d9,sub)
  sub=suba(d10,sub)
  sub=suba(d11,sub)
  sub=suba(d12,sub)
  sub = suba(d13, sub)
sub = suba(d14, sub)
sub = suba(d15, sub)
sub = suba(d16, sub)
  /**pri */
  
Otto = OO(d1, Otto)
Otto = OO(d2, Otto)
Otto = OO(d3, Otto)
Otto = OO(d4, Otto)
Otto = OO(d5, Otto)
Otto = OO(d6, Otto)
Otto = OO(d7, Otto)
Otto = OO(d8, Otto)
Otto = OO(d9, Otto)
Otto = OO(d10, Otto)
Otto = OO(d11, Otto)
Otto = OO(d12, Otto)
Otto = OO(d13, Otto)
Otto = OO(d14, Otto)
Otto = OO(d15, Otto)
Otto = OO(d16, Otto)



// Ram

Ram = RM(d1, Ram)
Ram = RM(d2, Ram)
Ram = RM(d3, Ram)
Ram = RM(d4, Ram)
Ram = RM(d5, Ram)
Ram = RM(d6, Ram)
Ram = RM(d7, Ram)
Ram = RM(d8, Ram)
Ram = RM(d9, Ram)
Ram = RM(d10, Ram)
Ram = RM(d11, Ram)
Ram = RM(d12, Ram)
Ram = RM(d13, Ram)
Ram = RM(d14, Ram)
Ram = RM(d15, Ram)
Ram = RM(d16, Ram)



// Ros
Ros = RO(d1, Ros)
Ros = RO(d2, Ros)
Ros = RO(d3, Ros)
Ros = RO(d4, Ros)
Ros = RO(d5, Ros)
Ros = RO(d6, Ros)
Ros = RO(d7, Ros)
Ros = RO(d8, Ros)
Ros = RO(d9, Ros)
Ros = RO(d10, Ros)
Ros = RO(d11, Ros)
Ros = RO(d12, Ros)
Ros = RO(d13, Ros)
Ros = RO(d14, Ros)
Ros = RO(d15, Ros)
Ros = RO(d16, Ros)

// Garf
Garf = GR(d1, Garf)
Garf = GR(d2, Garf)
Garf = GR(d3, Garf)
Garf = GR(d4, Garf)
Garf = GR(d5, Garf)
Garf = GR(d6, Garf)
Garf = GR(d7, Garf)
Garf = GR(d8, Garf)
Garf = GR(d9, Garf)
Garf = GR(d10, Garf)
Garf = GR(d11, Garf)
Garf = GR(d12, Garf)
Garf = GR(d13, Garf)
Garf = GR(d14, Garf)
Garf = GR(d15, Garf)
Garf = GR(d16, Garf)

// Elsa
Elsa = EA(d1, Elsa)
Elsa = EA(d2, Elsa)
Elsa = EA(d3, Elsa)
Elsa = EA(d4, Elsa)
Elsa = EA(d5, Elsa)
Elsa = EA(d6, Elsa)
Elsa = EA(d7, Elsa)
Elsa = EA(d8, Elsa)
Elsa = EA(d9, Elsa)
Elsa = EA(d10, Elsa)
Elsa = EA(d11, Elsa)
Elsa = EA(d12, Elsa)
Elsa = EA(d13, Elsa)
Elsa = EA(d14, Elsa)
Elsa = EA(d15, Elsa)
Elsa = EA(d16, Elsa)

// Pri
Pri = pris(d1, Pri)
Pri = pris(d2, Pri)
Pri = pris(d3, Pri)
Pri = pris(d4, Pri)
Pri = pris(d5, Pri)
Pri = pris(d6, Pri)
Pri = pris(d7, Pri)
Pri = pris(d8, Pri)
Pri = pris(d9, Pri)
Pri = pris(d10, Pri)
Pri = pris(d11, Pri)
Pri = pris(d12, Pri)

Pri = pris(d13, Pri)
Pri = pris(d14, Pri)
Pri = pris(d15, Pri)
Pri = pris(d16, Pri)

// Bea
Bea = BE(d1, Bea)
Bea = BE(d2, Bea)
Bea = BE(d3, Bea)
Bea = BE(d4, Bea)
Bea = BE(d5, Bea)
Bea = BE(d6, Bea)
Bea = BE(d7, Bea)
Bea = BE(d8, Bea)
Bea = BE(d9, Bea)
Bea = BE(d10, Bea)
Bea = BE(d11, Bea)
Bea = BE(d12, Bea)
Bea = BE(d13, Bea)
Bea = BE(d14, Bea)
Bea = BE(d15, Bea)
Bea = BE(d16, Bea)
// Echi
Echi = EC(d1, Echi)
Echi = EC(d2, Echi)
Echi = EC(d3, Echi)
Echi = EC(d4, Echi)
Echi = EC(d5, Echi)
Echi = EC(d6, Echi)
Echi = EC(d7, Echi)
Echi = EC(d8, Echi)
Echi = EC(d9, Echi)
Echi = EC(d10, Echi)
Echi = EC(d11, Echi)
Echi = EC(d12, Echi)

Echi = EC(d13, Echi)
Echi = EC(d14, Echi)
Echi = EC(d15, Echi)
Echi = EC(d16, Echi)
const chars = [
  { name: "Emilia", score: emi },
  { name: "Otto", score: Otto },
  { name: "Ram", score: Ram },
  { name: "Pri", score: Pri },
  { name: "Elsa", score: Elsa },
  { name: "Bea", score: Bea },
  { name: "Ros", score: Ros },
  { name: "Garf", score: Garf },
  { name: "Sub", score: sub },
  { name: "Echi", score: Echi }
]
chars.sort((a, b) => b.score - a.score);


localStorage.setItem("winner", chars[0].name);  
  return true
}
function v1(t) {
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true) {
      return false;
    }
  }
  return true;
}
function emt(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Emi")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function suba(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Sub")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function pris(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Pri")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function RM(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Ram")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function RO(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Ros")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function BE(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Bea")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function GR(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Garf")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function OO(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Otto")!=-1) {
      s=s+1
    }
  }
  return s
  

}function EA(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Elsa")!=-1) {
      s=s+1
    }
  }
  return s
  

}
function EC(t,s){
  
  for (i = 0; i < t.length; i++) {
    if (t[i].checked == true && (t[i].value).indexOf("Echi")!=-1) {
      s=s+1
    }
  }
  return s
  

}