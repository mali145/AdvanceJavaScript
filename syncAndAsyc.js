//  // blocking code
// function one(){
//     console.log("excuting function one")
//      // current time
//     const a=Date.now()

//     const seconds=3000
//      while(Date.now()-a <seconds){
//         console.log(Date.now()-a<seconds,Date.now())

//      }
     
// }

// function two(){
//     console.log("excuting function two")
// }
// function three(){
//     console.log("excuting function three")
// }
// function four(){
//     console.log("excuting function four")
// }






// one()
// two()
// three()
// four()




// console.log("start")

// //asynchro =non blocking code // it wiill go to sbrower to 2 minut after 2 minute it wiil come

// setTimeout(()=>{
//     console.log("under process")


// },2000)
// console.log("end")



// nested call back


// function one(callback){
//     setTimeout(()=>{
//     console.log("excuting function one")
//     callback()

//    },3000)

// }

// function two(callback){
//    setTimeout(()=>{
//     console.log("excuting function two")
//     callback()
    
//    },1000)
//  }

// function three(callback){
//     setTimeout(()=>{
//          console.log("excuting function three")
//          callback()

//     },1000)
   
// }

// function four(){

//   setTimeout(()=>{
//          console.log("excuting function four")

//     },500)
// }
// // caalback Hell
// one(()=>{
//     const err=true
//     if(err){
//         console.log(err)
//     }
//     console.log("excuting")
    
    
//     two(()=>{
//         console.log("two caalback executing")
//         const err=false
        
//         three(
//         ()=>
//             {

//                 console.log(" third function excuting for caalback")
//                 four()
//     })

// })
// } 
// )


// function cb(){
//     two()
// }



// / this is synchronous of set  time out
function customTimeOut(callback ,delay){
    
    //  this will give in epoch time 

    let currentTime=Date.now()
    while(Date.now() -currentTime <delay){

    }
    callback()

}




customTimeOut(()=>{
    console.log("custom time out callback")

},3000)



// paramenter passes in setTimeOut
function callback(){
    console.log(`hi ${name}`)
}
setTimeout(callback,2000,"maliha")




