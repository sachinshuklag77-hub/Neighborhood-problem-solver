import {useEffect,useState} from "react";
import axios from "axios";


function Admin(){

const [issues,setIssues]=useState([]);


const loadIssues=()=>{

axios.get("http://localhost:5000/api/issues")
.then(res=>{
setIssues(res.data);
});

};


useEffect(()=>{

loadIssues();

},[]);



const updateStatus=(id,status)=>{


axios.put(
`http://localhost:5000/api/issues/${id}`,
{
status:status
}
)
.then(()=>{

loadIssues();

});


};




return(


<div className="container py-5">


<h1 className="fw-bold">

Admin Dashboard

</h1>


<p className="text-muted">

Manage and monitor community complaints

</p>





{/* STATS */}


<div className="row mt-4 g-4">



<div className="col-md-4">

<div 
className="card shadow border-0 p-4"
style={{borderRadius:"20px"}}
>

<h6 className="text-muted">
Total Complaints
</h6>

<h1 className="fw-bold">
{issues.length}
</h1>

</div>

</div>





<div className="col-md-4">

<div 
className="card shadow border-0 p-4"
style={{borderRadius:"20px"}}
>

<h6 className="text-muted">
Pending
</h6>

<h1 className="fw-bold text-warning">

{
issues.filter(
i=>i.status==="Pending"
).length
}

</h1>

</div>

</div>





<div className="col-md-4">

<div 
className="card shadow border-0 p-4"
style={{borderRadius:"20px"}}
>

<h6 className="text-muted">
Solved
</h6>

<h1 className="fw-bold text-success">

{
issues.filter(
i=>i.status==="Solved"
).length
}

</h1>

</div>

</div>


</div>







<h3 className="fw-bold mt-5 mb-4">

Recent Complaints

</h3>





{

issues.map((item)=>(


<div 
key={item.id}
className="card shadow border-0 mb-4 p-4"
style={{
borderRadius:"25px"
}}
>


<div className="row align-items-center">



<div className="col-md-8">


<h3 className="fw-bold">

{item.title}

</h3>


<p className="text-muted">

{item.description}

</p>



<div>


<span className="badge bg-primary me-2">

{item.category}

</span>


<span className="badge bg-secondary">

📍 {item.location}

</span>


</div>



<div className="mt-3">


{

item.priority==="High" &&

<span className="badge rounded-pill bg-danger p-2">

🔴 High Priority

</span>

}


{

item.priority==="Medium" &&

<span className="badge rounded-pill bg-warning text-dark p-2">

🟡 Medium Priority

</span>

}


{

item.priority==="Low" &&

<span className="badge rounded-pill bg-success p-2">

🟢 Low Priority

</span>

}



</div>


</div>







<div className="col-md-4">


<label className="fw-bold">

Update Status

</label>


<select

className="form-select mt-2"

value={item.status}

onChange={(e)=>
updateStatus(
item.id,
e.target.value
)
}

>


<option>
Pending
</option>


<option>
In Progress
</option>


<option>
Solved
</option>


</select>



</div>



</div>



</div>



))


}



</div>


)

}


export default Admin;