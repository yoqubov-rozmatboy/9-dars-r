// //Array mathods 2 
const arr = [1, 2, 3, 4, 5, 6,]

// //find - shartni bajaruvchi birinchi elementni qaytaradi ( boshidan )
// console.log(arr.find(el  => el > 5));


// // findLast -  shartni bajaruvchi birinchi elementni qaytaradi ( oxiridan )
// console.log(arr.findLast(el => el > 5));

// //findIndex - elementlarning indexlarini qaytaradi (boshidan)
// console.log(arr.findIndex(el => el == 6));

// //findLastIndex
// console.log(arr.findLastIndex(el => el > 5));

// //IndexOf 
// console.log(arr.indexOf(6));

// //lastIndexOf
// console.log(arr.lastIndexOf(1));

// //isArray
// let varMy = {}
// let num = 2
// console.log(Array.isArray(arr));

//filter - shart asosida elemntlarni saralaydi 
// console.log(arr.filter(el => el > 5));

//map 
// const newArr = arr.map(el => el * 2)
// console.log(newArr);

//every = array elementlarining hammasi shartni bajara olishi kerak (belean)
// console.log(arr.every(el => el > 0));

//some - array elementlarining kamida bittasini  shartni bajara olishi kerak (belean)
// console.log(arr.some(el => el > 10));

//forEach

let even = []
let odd = []

arr.forEach((el) => {

    if (el % 2 == 1) {
        odd.push(el)
    }else{
        even.push(el)
    }
}
)
console.log(odd);
console.log(even);

const myArr = Array.from({length: 1000})
const body = document.querySelector('body')

myArr.forEach((el , index ) =>{
    const title = document.createElement('h1')
    title.textContent= `${index + 1} ) Rozmatboy`
    body.append(title)
})