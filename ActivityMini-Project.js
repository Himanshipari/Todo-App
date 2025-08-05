let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");

btn.addEventListener("click", function(){
    let item=document.createElement("li");
    item.innerText=inp.value;

    let delBtn=document.createElement("button");
    delBtn.innerText="delete";
    delBtn.classList.add("delete");
    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="";
});
   
  ul.addEventListener("click", function(event){
    if(event.target.nodeName=="BUTTON");{
     let listItem = event.target.parentElement;
     listItem.remove();
    console.log("deleted");
    }                                              //u can also do console.dir nodeName btata hb kis cheez ne triggered kiya kya p,h,btn etc tha
    
  });
  //hm dekh skte h niche delbtn wala event listener naye btn ke liye kaam nhi kr rha tha
  //but jo naye waala eventlistener h jo hmne parent ke liye use kiya h vo hamare naye btns pe kaam kr rha h bcz of event bubbling ke wajah se kaam kr rha h 
// let delBtns=document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click", function(){
//        let par=this.parentElement;
//        console.log(par);
//        par.remove();                        //lekin jo delete h voh purane list pe kaam kr rhe h naye pe nhi if hm
    // });                                      //chahte h ki naye pe bhi kaam kre delet btn toh Event delegation padhte h  
// }