let command = process.argv[2];
let input = process.argv.slice(3);

let list = [
{
    name : 'sum' ,
    func : (values)=>Number(values[0])+Number(values[1])
},
{
    name : 'print',
    func : (values)=>
    {
        return(
            `{
            name : ${values[0]}
            email : ${values[1]}
            age  : ${values[2]}
            
            }`
        )
    }
}

]

let result = false;
for(i=0 ; i<list.length;i++)
{
    if(list[i].name===command)
        console.log('sum is ' ,list[i].func(process.argv.slice(3)))
}