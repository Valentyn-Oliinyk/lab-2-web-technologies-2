(function(window){
  var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

  for (var i = 0; i < names.length; i++) {

  var name1 = names[i];
  var firstChar = name1.charAt(0).toLowerCase();
  if (firstChar == "j") {
    window.GoodByeFunction(name1);
  } else {
    window.helloFunction(name1);
  }
  }
  console.log("-----------------------");
})(window);


(function(window){
  
  console.log("Кількість людей які отримають 'Hello' обирається рандомно, як і те хто саме.")
  console.log("-----------------------");
  var my_names = ["Alice", "Bob", "Diana", "Ethan", "Fiona", "George", "Hannah", "Ian", "Julia", "Kevin", "Luna"];

var random_arr = new Array(Math.floor(Math.random() * my_names.length + 1));

var index_arr = Array.from({length: my_names.length}, (_, i) => i);

for (let i = index_arr.length - 1; i >= 0; i--) {
  let j = Math.floor(Math.random() * (i + 1));
  [index_arr[i], index_arr[j]] = [index_arr[j], index_arr[i]];
}

random_arr = index_arr.slice(0, random_arr.length);

for(let i = 0; i < my_names.length; i++){
  if(random_arr.includes(i)){
    window.helloFunction(my_names[i]);
  }
  else{
    window.GoodByeFunction(my_names[i]);
  }
}
console.log(random_arr);
})(window);