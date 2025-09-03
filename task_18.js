let eded=prompt('Salam, zehmet olmasa bir eded daxil edin: ');
eded=Number(eded);
let reqem=[];
while (eded>0) {
 let say=eded%10;
  reqem.push(say);
  eded=Math.floor(eded/10);
}

alert("Ədəd rəqəmlərinin sayı: "+reqem.length);