const greet = (name, greetingsMsg, cb) => {
    console.log(`Hi ${name}`);
    cb(greetingsMsg)
};

const sayGreetings = (greetMessage) => { 

    console.log(greetMessage);

}



greet("Muy", "Good Night", sayGreetings);