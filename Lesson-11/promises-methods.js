


const promiseGenerator = (decidor, delay) => new Promise((resolve, reject) => {
    if (decidor) {
        setTimeout(() => resolve ({status: 'success'}), delay)
    } else {
        setTimeout (() => reject ({status: 'error'}), delay)
    }
})

const promise1 = promiseGenerator(false, 1000);
const promise2 = promiseGenerator(false, 500);
const promise3 = promiseGenerator(false, 1500);

// Promise.all([promise1, promise2, promise3])
//     .then((res) => {console.log(res)})
//     .catch((err) => {console.log(err)})     



//метот промиса ALL нужен, если необходимо дождаться загрузки всех элементов на странице

// Promise.allSettled([promise1, promise2, promise3])
//     .then((res) => {console.log(res)})
//     .catch((err) => {console.log(err)})     

// 
//  
Promise.race([promise1, promise2, promise3])
//     .then((res) => {console.log(res)})
//     .catch((err) => {console.log(err)}) 
    




// Промис ANY нужен, если необходимо дождаться загрузки хотя бы одного элемента на странице
Promise.any([promise1, promise2, promise3])
    .then((res) => {console.log(res)})
    .catch((err) => {console.log(err)})     

