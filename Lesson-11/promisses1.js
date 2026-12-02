

// new Promise((resolve, reject) => {
//     resolve("Promise resolved successfully");
// }

const promiseGenerator = (decidor) => new Promise((resolve, reject) => {
    if (decidor) {
        setTimeout(() => resolve ({status: 'success'}), 1000)
    } else {
        reject ({status: 'error'})
    }
})

// const promise = promiseGenerator(true);
// console.log(promise);

promiseGenerator(true)
    .then((res) =>res.status, (err)=> {console.log(err)})
    .then((status) => {console.log(status)})
    .catch((err) => {console.log(err)})


  function promiseAbc() {
    return fetch  ('https://swapi.dev/api/planets/7/', {method: 'GET'})
    .then((res) => res.json())
    .then((data) => data)
    .catch((err) => {console.log(err)});
  }
  
  const asyncPromiseAbc = async () => {
    try {
      const result = await promiseAbc();
      console.log(result);
    } catch (err) {
      console.log(err);
    }
}
asyncPromiseAbc ()