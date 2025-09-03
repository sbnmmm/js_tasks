let eded=prompt('Salam, zehmet olmasa bir eded daxil edin: ');
eded=Number(eded);
hasil=1;
while(eded>0){
    say=eded%10;
    hasil*=say;
    eded=Math.floor(eded/10);
}
alert("Bu ədədin rəqəmlərinin hasili: "+hasil);