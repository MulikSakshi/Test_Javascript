function taskdelay(name){
 return new Promise(resolve =>{
    let time = Math.random() * 1500 + 500
    setTimeout(() => {
        console.log(`Task${name}completed`)
        resolve()
    },time)
 })
}

async function taskRun(){
    await taskdelay("A")
    await taskdelay("B")
    await taskdelay("C")
    console.log("All Tasks completed")
 }

 taskRun()