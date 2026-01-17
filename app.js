let todo = [];
let req = prompt("Enter your Request");
while(true){ 
  if(req == "quit"){
    console.log("quitting the app...");
    break;
  }

  if(req == "list"){
    console.log("---------");
    for(let i=0; i<todo.length; i++){
      console.log(i, todo[i]);
    }
    console.log("---------");
  }
  else if(req == "add"){
    let task = prompt("Plz enter the tast you want to add..");
    todo.push(task);
    console.log("task added");
  }
  else if( req == "delete"){
    let idx = prompt("plz delete the task index...");
    todo.splice(idx, 1);
    console.log("task deleted");
  }
  else{
    console.log("worng request!");
  }
    req = prompt("Enter your Request");
}



