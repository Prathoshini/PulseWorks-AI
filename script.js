

// // const sum = (a,b)
// //     console.log(a+b)
// // sum(10,20)

// function add(){
//     const a=10;
//     console.log(a+b)
    
  
// }
// add();
// a=90
// var b=45;
// console.log(a)

// let a=["prem","dharshan","jayharshan"]
// console.log("start")
// setTimeout(()=>{
//     console.log("delayed time")
// },2000)
// console.log("waiting")
// console.log("end")

// const mypromise=new Promise((resolve,reject)=>{
// let orderPlaced=false
// if(orderPlaced){
//     resolve("order successfull")
// }else{
//     reject("order rejected")
// }
// });
// mypromise.then((result)=>{
//     console.log(result)
// }).
// catch((result)=>{
//     console.log(result)

// }).finally(()=>{
//     console.log("no orders")
// });

function getDatas() {
    return new Promise((resolve)=>{
       setTimeout(()=>{
       console.log("delayed time")
       resolve()
        },2000)
    }) 
}
async function display(){
    console.log("start");
    await getDatas();
    console.log("end");
    
}
display()

