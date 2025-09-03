let num=prompt('Salam, zehmet olmasa istediyiniz bir ededi daxil edin: ');
num=Number(num);
let bolenler=[];
for(i=1;i<=num;i++) {
    if(num%i==0){
        bolenler.push(i);
    }
}
alert('Ədədin bölənləri: '+bolenler.join(","));