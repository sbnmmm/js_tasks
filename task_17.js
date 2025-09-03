let num=prompt('Salam, zəhmət olmasa bir ədəd daxil edin: ');
num=Number(num);
multiply=1;
for(i=1; i<=num;i++){
    if(num%i==0){
    multiply*=i;
    }
}
alert("Ədədin bölənlərin hasili:"+multiply);