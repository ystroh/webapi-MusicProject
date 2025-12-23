const uri = '/Users';
let id=0;

document.getElementById('myForm').addEventListener('submit', function(event) {
    event.preventDefault()
    myFunction();
});

function myFunction() {
    id+=1;
    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;
    const User={
        Id:id,
        Name:name,
        password:password
    
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(User)
    })
    // .then(response => response.json())
    .then((response) => {
        saveToLocalStorage(response.token);
    })
    .catch(error => console.error('Unable to login.', error));



   }


//    fetch(uri, {

//     method: 'POST',
    
//     headers: {
    
//     'Accept': 'application/json',
    
//     'Content-Type': 'application/json'
    
//     },
    
//     body: JSON.stringify(User)
    
//     })
    
//     .then(response => {
    
//     return response.text(); // קבל את התגובה כטקסט
    
//     })
    
//     .then(text => {
    
//     console.log(text); // הדפס את התגובה
    
//     // אם זה JSON, עכשיו תוכל לנתח אותו
    
//     try {
    
//     const jsonResponse = JSON.parse(text);
    
//     // המשך עם עיבוד ה-jsonResponse
    
//     } catch (error) {
    
//     console.error('Error parsing JSON:', error);
    
//     }
    
//     })
    
//     .catch(error => console.error('Unable to login.', error));

// }




 
function saveToLocalStorage(token) {
 const  myToken =  JSON.stringify(token)
   
        localStorage.setItem("Token", myToken);
        window.location.href = 'login.html';
}