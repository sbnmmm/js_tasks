let num=prompt('Salam, zehmet olmasa bir eded daxil edin: ');
num=Number(num);
let bolenler=[];
for(i=1;i<=num;i++)
{
    if(num%i==0){
        bolenler.push(i);
    }
}
alert('Bu ədədin bölənlərinin sayı: '+bolenler.length);