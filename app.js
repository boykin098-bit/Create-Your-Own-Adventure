const prompt = require(`prompt-sync`)();
const username = prompt(`what is your name?`);
console.log(`Your name is ${username}`);
console.log(`Greetings, ${username}! Your wondeful quest awaits.`)

//Begin Quest 
console.log(`The goal of the game is to beat the first gym leader in Pokemon. First you must select your starter Pokemon.`)
console.log(`1. Charmander "Fire type"`)
console.log(`2. Bulbasaur "Grass type"`)
console.log(`3. Squirtle "Water Type"`)
const choice = prompt(`Which Pokemon did you choose? (Charmander, Bulbasaur, Squirtle):`)
if(choice === `Charmander`){
    console.log(`You start at level 6.`)
}
if(choice === `Bulbasaur`){
    console.log(`You start at level 7.`)
}
else if(choice === `Squirtle`){
    console.log(`You start at level 8`)
}
console.log(`There are two ways to level up your Pokemon. You can either gain experince points in battle, or compete in Pokemon Contests.`)
const experinceType =prompt(`How would you like to level up your Pokemon?`)
if(experinceType === `Trainer Battles`){
    console.log(`You must defeat four trainers in order to have enough "experince points" to evolve your Pokemon`)
}
else if(experinceType === `Pokemon Contests`){
    console.log(`You must win four Pokemon Contests in order to have enough "experince points" to evolve your Pokemon.`)
}
 
console.log(`Now its time for your Pokemon to evolve!`) 
 if( choice === "Charmander"){
    console.log(`Congragulations! Your Charmander evolved into Charmeleon!`)
 }  
 else if( choice === `Bulbasaur`){
    console.log(`Congragulations! Your Bulbasaur evovled into Ivysaur!`)
 }
 else if( choice === `Squirtle`){
    console.log(`Congragulations! Your Squritle evovlved into a Wartortle`)
 }
const choice2 =prompt(`It's Gym Leader Time! Would you like to go to the pokeMart for battle items before challanging the gym leader?`)
 if(choice2 === `Yes`){
    console.log(`You may purchase healing items, and status effects`)
 }  
 else if(choice2 === `No`){
    console.log(`Battle and defeat Brock!`)
 }
