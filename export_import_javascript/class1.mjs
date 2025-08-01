    const sayHellow=(message)=>{
    console.log(message)
}


    const saGood=(message)=>{
    console.log(message)
}
// للوصول الي الداله من اي مكان نسوي لها export
//export default sayHellow;
//لوكانت اكثر من داله نعمل اقواس
export  {sayHellow,saGood};



// او هذه الطريقه للشي الذي اريده
//    export const saGood=(message)=>{
//     console.log(message)
// }

// او لتعريف متغير للوصول اليه من اي مكان
// export const server_name="localhost"