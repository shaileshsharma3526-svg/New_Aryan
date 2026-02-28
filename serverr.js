const express = require('express');
const app = express();
const db = require('./db');
require('dotenv').config();

const bodyParser = require('body-parser');
app.use(bodyParser.json());
const Person = require('./models/Person');
const PORT = process.env.PORT || 3000


app.get('/', function (req, res) {
  res.send('Hello World Aryan ')
})

// app.get('/aryan',(req, res)=>{
//   res.send('Hello mr aryan pleej pickup the call');
// })

// app.get('/motorola',(req,res)=>{
//   let motorola = {
//     series_name: 'edge 60 pro',
//     colour: 'green',
//     display: 'curved',
//     storage: '265gb',
//     ram: '12gb'
    
//   }
//   res.send(motorola);
// });

// app.post('/items',(req,res) =>{
//   res.send('data is succesfully saved:')
// })

// app.post('/person', async (req,res) =>{
// try{
//   const data = req.body;

//   const newPerson = new Person(data);

//   const response =  await newPerson.save();
//       console.log('data savedc');
//       res.status(200).json(response);
// }

// catch(err){
//     console.log(err);
//     res.status(500).json({error:'internal server error:'});
// }
  
// })

// app.get('/person',async (req,res)=>{
//   try{
//   const data = await Person.find();
//   console.log('data fetched');
//   res.status(200).json(data);
//   }
//   catch(err){
//     console.log(err);
//     res.status(500).json({error:'internal server error:'});
//   }
// })

// app.get('/person/:workType', async (req,res)=>{
//   try{
//     const workType =  req.params.workType;
//     if( workType == 'chef' || workType == 'manager' || workType == 'waiter'){
//       const response = await Person.find();
//       console.log('response fetched');
//       res.status(200).json(response);
//     }else{
//       res.status(404).json(error, 'invalid work type');
//     }
//   }
//   catch(err){
//     console.log(err);
//     res.status(500).json({error:'internal server error:'});
//   }
// })

const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);

app.listen(PORT, () => {
  console.log('listening port')
});