console.log("Hi there!")
console.log("I am excited to talk to you.")

let bot
bot = "teacherBot"
let botLocation = "the universe"

console.log("Allow me to introduce myself.")

let botIntroduction = "My name is " + bot +  "."
console.log(botIntroduction)

let botLocationSentence = "I live in " + botLocation + "."
console.log(botLocationSentence)

bot = "professorBot"

let nickNmaeIntroduction = "My nickname is " + bot + "."
// უნდა დაწეროს professorBot
console.log(nickNmaeIntroduction)

bot = "awesomeTeacherBot"
 
let newNicknameGreeting = "I love my nickname but I wish people would call me " + bot + "."
console.log(newNicknameGreeting)

let favoriteSubject = "Computer Science"
let favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + "."
console.log(favoriteSubjectSentence)

console.log("Well, it was nice to talk to you. Have a nice day!") 

//(template literal-ის გამოყენებით)

console.log("--- template literals ---")

// განსხვავდება მე-7 და მე-10 ნაბიჯების ხაზები, რადგან bot ახლა "awesomeTeacherBot"-ია.
// ზემოთ მე-7-ში იყო "teacherBot", მე-10-ში კი "professorBot".

console.log(`My name is ${bot}.`)
console.log(`I live in ${botLocation}.`)
console.log(`My nickname is ${bot}.`)
console.log(`I love my nickname but I wish people would call me ${bot}.`)
console.log(`My favorite subject is ${favoriteSubject}.`)
