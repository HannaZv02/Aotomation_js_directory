


const asyncPow = async  (arg) =>  arg **2;
 
asyncPow(3)
   .then((res) => console.log(res)) 
   .catch((err) => console.log(err));


const asyncResolver = async () => {
    console.log (await asyncPow(3));
  }

  console.log(asyncResolver());


  // 1:27:00