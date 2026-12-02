
function saySmth(phrase, name) {
  console.log(`${phrase} ${name}!`);
}
 
// console.log('This is a message from the main thread');
// setTimeout(saySmth, 10000, 'Hello', 'John');

// setTimeout(() => {
//   console.log('This is a message from setTimeout');
// }, 5000);

// console.log('This is another message from the main thread');


setInterval (saySmth, 2000, 'Hello', 'John');
