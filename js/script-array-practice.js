//STEP 1
console.log("STEP 1")
let movie = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can']
// console.log(movie)
console.log(movie[1])

//STEP 2
console.log("STEP 2")
let mymovies = new Array(5)
mymovies[0] = 'The Aviator';
mymovies[1] = 'Titanic';
mymovies[2] = 'The Departed'
mymovies[3] = 'The Great Gatsby';
mymovies[4] = 'Catch Me If You Can';
console.log(mymovies[0])

//STEP 3
console.log("STEP 3")
let movies1 = new Array(5)
movies1[0] = 'The Aviator';
movies1[1] = 'Titanic';
movies1[2] = 'The Departed'
movies1[3] = 'The Great Gatsby';
movies1[4] = 'Catch Me If You Can';
movies1.splice(2,1, 'Pretty woman'); 
console.log(movies1);
console.log(movies1[2]);
console.log(movies1.length)

//STEP 4
console.log("STEP 4")
/* Declare an array called movies using literal notation
and use the delete operator to remove the first movie 
in the array in two ways. */
console.log("First method:")
let movie2 = [];
movie2[0] = 'The Aviator';
movie2[1] = 'Titanic';
movie2[2] = 'The Departed'
movie2[3] = 'The Great Gatsby';
movie2[4] = 'Catch Me If You Can';
// The array content after deletion
delete movie2[0];
console.log(movie2)
console.log("length:",movie2.length); /* The length remains the same,
but the element at index 0 is undefined */
console.log("Second method:")
let movies2 = ['The Aviator','Titanic','The Departed','The Great Gatsby','Catch Me If You Can'];
// The array content after deletion
delete movies2[0];
for (const element of movies2) {
  console.log(element);
}
console.log(movies2)
console.log("length:",movies2.length); 


//STEP 5
console.log("STEP 5")
let movie5 = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']
for (let i in movie5) {
	console.log(movie5[i])
}

//STEP 6
console.log("STEP 6")
let movies6 = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']
for (const movie6 of movies6) {
	console.log(movie6)
}
//STEP 7
console.log("STEP 7")
let movie7 = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']
let movies7 = movie7.sort()
console.log(movies7)


//STEP 8
console.log("STEP 1")
let existingMovies = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']

// Create a new array that includes existing movies and new movies
let leastFavMovies = ['Blood Diamond','The Revenant','One Battle After Another'];
let newMovies = [...existingMovies,...leastFavMovies]
let existingMoviesToString = existingMovies.join('\n')
console.log(`Movies I like : \n${(existingMoviesToString)}`)
let leastFavMoviesToString = leastFavMovies.join('\n')
console.log(`Movies I regret watching : \n ${(leastFavMoviesToString)}`)

//STEP 9
console.log("STEP 9")
let existingMovies1 = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']
let leastFavMovies1 = ['Blood Diamond','The Revenant','One Battle After Another'];
let movieNew = existingMovies.concat(leastFavMovies1)
let movieNewreverse = movieNew.sort().reverse();
console.log(movieNewreverse)
//console.log(movieNew.reverse())

//STEP 10
console.log("STEP 10")
let existingMovies2 = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']
let leastFavMovies2 = ['Blood Diamond','The Revenant','One Battle After Another'];
let movieNew1 = existingMovies.concat(leastFavMovies1)
let lastItem = movieNew1.pop()
console.log(lastItem)

//STEP 11
console.log("STEP 11")
let existingMovies3 = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind']
let leastFavMovies3 = ['Blood Diamond','The Revenant','One Battle After Another'];
let movieNew3 = existingMovies.concat(leastFavMovies1)
let lastItem3 = movieNew3.pop()

movieNew3.unshift(lastItem3)
console.log(movieNew3)
const firstMovie = movieNew3[0];
console.log(firstMovie);

//STEP 12
console.log("STEP 12")
let movies = ['The Aviator ','Titanic','The Departed','The Great Gatsby','Catch Me If You Can','Pretty woman','Gone with the Wind','Blood Diamond','The Revenant','One Battle After Another','Blood Diamond']
const moviesToRemove = ['Blood Diamond','One Battle After Another'];
const likedMovies = ["Hachi: A Dog's Tale", "Breakfast at Tiffany's"];

const remainingMovies = movies.filter(movie => !moviesToRemove.includes(movie));
const newlikedMovies = remainingMovies.concat(likedMovies)
console.log(remainingMovies);
console.log(newlikedMovies)

//STEP13
console.log("STEP 13")
let moviemy = [["The Aviator ",1],["Titanic",2],["The Departed",3],["The Great Gatsby",4],["Catch Me If You Can",5]]
const movieNames = moviemy.flatMap(movieAndRank =>
  movieAndRank.filter(item => typeof item === 'string')
)
console.log(movieNames);

//STEP 14
console.log("STEP 14")
let employees = ['ZAK', 'JASSIKA', 'MARK','FRED','SALLY']
// Create an anonymous function showEmployee that takes one parameter (an array)
const showEmployee = function(employeeArray) {
  
  // Loop through the passed array and display each employee.
  for (let i = 0; i < employeeArray.length; i++) {
    console.log(employeeArray[i]);
  }
};
// Call the showEmployee function, passing in the employees array
showEmployee(employees);

//STEP 15
console.log("STEP 15")
function filterValues(arr) {
  
  return arr.filter(Boolean);
}
let originalArray = [58, '', 'abcd', true, null, false, 0];
let filteredArray = filterValues(originalArray);
console.log("Test Data:", originalArray);
console.log("Result:",filteredArray);

//STEP 16
console.log("STEP 16")
function getRandomArrayItem(arr) {
  // Check if the array is empty to prevent errors
  if (arr.length === 0) {
    return undefined; // Or throw an error, depending on desired behavior
  }

  // Generate a random index within the array's bounds
  const randomIndex = Math.floor(Math.random() * arr.length);

  // Return the element at the random index
  return arr[randomIndex];
}
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const randomNum = getRandomArrayItem(numbers);
console.log(randomNum); // Will output a random number from the 'numbers' array

//STEP 17
console.log("STEP 17")
function findLargestNumber(arr) {
  // Handle empty array case
  if (arr.length === 0) {
    return undefined; // Or throw an error, depending on desired behavior
  }
  // Use Math.max with the spread operator to find the largest number
  return Math.max(...arr);
}
const numbers1 = [1, 0, 3, 8, 15];
const largest1 = findLargestNumber(numbers1);
console.log(`The largest number in [${numbers1}] is: ${largest1}`); 