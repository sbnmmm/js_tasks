let num=prompt('Salam, zehmet olmasa bir eded daxil edin: ');
num=Number(num);
sum=0;
for(i=1; i<=num;i++)
{
    if(num%i==0){
        sum+=i
    }
}
alert('Ədədin bölənlərinin cəmi: '+sum)