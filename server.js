const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());
app.listen(port, function(){
    console.log("Server is running on : http://localhost:"+port);
})
var users=[
    {
        "id":1,"name":"John","gender":"M","image":"john.png"
    },
    {
        "id":2,"name":"Jane","gender":"F","image":"jane.png"
    }
]
var nextId = 3;

app.get("/api/users",function(req,res){
	return res.status(200).json(users);
})

function fI(id)
{
	for(var i=0;i<users.length;i++)
	{
		if(users[i].id == id)
		{
			return i;
		}
	}
	return -1;
}

app.get("/api/users/:id",function(req,res){
	var id = Number(req.params.id);
	var index = fI(id);
	if(index != -1)
	{
		return res.status(200).json(users[index]);
	}
	else
	{
		return res.status(404).json({"Message":"User Not Found id:"+id});
	}
})

app.post("/api/users",function(req,res){
	var u = req.body;

	if(!u.name || !u.gender)
	{
		return res.status(400).json({"Message":"Give all details"});
	}
	var newu = {
		"id":nextId++,
		"name" : u.name,
		"gender"	: u.gender,
		"image"	: u.image
	};

	users.push(newu);
	res.status(201).json({"Message":"Added user","User":newu});
})


app.listen(port , function(){
	console.log("Server is runnning ig: http://localhost:"+port);
});