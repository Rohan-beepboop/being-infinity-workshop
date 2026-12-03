// alert("Hello From Js")

var users =[
    {
        "name": "Jane Sorrow",
        "gender": "Female",
        "image": "jane.png"
    },

        {
        "name": "John Sorrow",
        "gender": "Male",
        "image": "john.png"
    },    
]

var curID=0;

function toggleUser(){
    curID = (curID+1) % users.length;
    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src=users[curID].image;
    userName.innerHTML=users[curID].name;
    userGender.innerHTML=users[curID].gender;

}

function random()
{
    fetch("https://randomuser.me/api").then(
        function(res){
            return res.json();
        }
    ).then(function(data){

        var userImage = document.getElementById("user-image");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");    
        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first +" "+data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;  

    })
    .catch({
        function(err){
            console.log(err);
        }
    })

}
