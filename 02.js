let x = process.argv[2];
console.log('X:',x);
let f = process.argv.slice(3);
console.log('f:',f);

function sum(a,b)
{
console.log('sum is : ',Number(a)+Number(b));
}
function minus(a,b)
{
console.log('sum is : ',Number(a)-Number(b));
}

if(x==='sum')
{
    sum(f[0],f[1]);
}
else if (x==='minus')
{
minus(f[0],f[1]);
}
else 
{
    console.log('command not found');
}