const mysql2=require('mysql2');
//s1-import the package
//install the package and require that package
//s2-configure the db details


const connection=mysql2.createConnection({
    host:'localhost',
    user:'root',
    password:'sindhukle@2006',
    database:'democlass'
})

//s3-connect the database

connection.connect(function(err){
    if(err) throw err;
    return;
})
console.log(`connection successful`);

connection.query("select * from employee",function(error,results,fields){
    if(error) throw error;
    console.log(results);

    connection.end();
})