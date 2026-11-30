let pr = new Promise(function(resolve, reject) {
    setTimeout(() => {
        let rn = Math.floor(Math.random() * 10);
        if (rn > 5) resolve("resolved "+rn);
        else reject("rejected "+rn);
    }, 2000);
});

pr.then(function(value){
    console.log(value);
}).catch(function(value){
    console.log(value);
});