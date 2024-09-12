const {spawn}=require('child_process')

//const childPython = spawn('python', [--version]);
const childPython = spawn('python', ['check.py']);

childPython.stdout.on('data', (data)=>{
    console.log(data.toString());
});

