let username=document.querySelector("#username");
let email=document.querySelector("#email");
let btn=document.querySelector("#btn");
let message=document.querySelector("#message");

btn.addEventListener('click',function(){
    event.preventDefault();

    let condition="";
    if(username.value ===""||email.value ==="")
    {
        condition="emptyfield";
       
    }
      else if(!email.value.includes("@"))
    {
        condition="invalidemail";
    }
    else{
        condition="Accept";
    }
   
          switch(condition){
            case 'emptyfield':
                message.value="Empty field";
                
            break;
            case 'invalidemail':
                  message.value="invalid Email"; 
            break;
            case 'Accept': 
             message.value="Accepted";
          }
         
        });
     
 let image=document.querySelectorAll(".paint");
 image.forEach(function(image){


 image.addEventListener('mouseover',function()
{
      image.style.transform="scale(1.5)";
      
});
 image.addEventListener('mouseout',function()
{
      image.style.transform="scale(1)";
      
});
 });