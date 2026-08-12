let n=3;

 for(let i=1;i<=n;i++){
    let row="";
    for(let j=1;j<=n-i;j++)
    {
        row=row+" ";
    } 
    for(let y=1;y<=2*i-1;y++){
        row = row +"*";
    }
    console.log(row);
}
