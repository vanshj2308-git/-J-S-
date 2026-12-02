//dates
 let D = new Date()
 console.log(D.toJSON())
  let newdate = new Date(2022,0,23)
  console.log(newdate.toString())
  //month satrt in js from 0
  let newdate1 = new Date(2022-0-23)
   console.log(newdate1.toLocaleString())
   //timestamp

   
//in milisecond
console.log(Date.now())
//in second
console.log(Math.round(Date.now()/1000))


