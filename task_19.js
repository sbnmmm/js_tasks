let eded=prompt('Salam, zehmet olmasa bir eded daxil edin: ');
eded=Number(eded);
cem=0;
while(eded>0){
    say=eded%10;
    cem+=say;
    eded=Math.floor(eded/10);
}
alert("Bu ədədin rəqəmlərinin cəmi: "+cem);
