// var fs = require('fs');
// var os = require('os');

// var arr = os.userInfo();
// console.log(arr);

// fs.appendFile('greeting.txt', ' hi '+ arr.username +'!\n',()=>{
//     console.log("File Is Created:....")
// })
// fs.chown('hey.txt', 105, 11, ()=>{
//     console.log("Second file is created:...")
// })


var _ = require('lodash');
 var data = ['aryan','Aryan','Aryan',2,3,1,2,2,2,32,2];


 console.log(_.uniq(data));