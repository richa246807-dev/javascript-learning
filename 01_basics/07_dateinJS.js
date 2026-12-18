// let myDate = new Date()
// console.log(myDate)
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toISOString)
// console.log(myDate.toJSON)
// console.log(myDate.toLocaleString)
// console.log(myDate.toLocaleDateString)

//let createdDate = new Date(2026,18,1)
// let createdDate = new Date(2026,1,18,5,3)
// let createdDate = new Date("2026-01-18")
//let createdDate = new Date("18-01-2026")
//console.log(createdDate.toLocaleString())
let myTimeStamp = Date.now()
console.log(myTimeStamp)
console.log(Date.now())
console.log(Math.floor(Date.now() /1000))//in second

let newDate = new Date()
console.log(newDate)
console.log(newDate.getMonth())
console.log(newDate.getDay())
console.log(newDate.getMilliseconds())

newDate.toLocaleString("default",{
    weekDay:"long"
})