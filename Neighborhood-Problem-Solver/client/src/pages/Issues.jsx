import {useEffect,useState} from "react";
import axios from "axios";


function Issues(){

const [issues,setIssues]=useState([]);


useEffect(()=>{

axios.get("http://localhost:5000/api/issues")
.then(res=>setIssues(res.data))

},[]);



const getPriorityClass=(priority)=>{

if(priority==="High")
return "bg-danger";

if(priority==="Low")
return "bg-success";

return "bg-warning text-dark";

}



const getStatusClass=(status)=>{

if(status==="Solved")
return "bg-success";

if(status==="In Progress")
return "bg-primary";

return "bg-warning text-dark";

}



return(

<div className="container mt-5">


<h1 className="text-center fw-bold mb-5">

Community Issues

</h1>


<div className="row">


{
issues.map(issue=>(


<div className="col-lg-4 col-md-6 mb-4" key={issue.id}>


<div 
className="card border-0 shadow-lg h-100"
style={{
borderRadius:"20px"
}}
>



<div className="card-body p-4">


<div className="d-flex justify-content-between">


<span 
className={`badge ${getPriorityClass(issue.priority)}`}
>

{issue.priority} Priority

</span>


<i className="bi bi-exclamation-triangle fs-3"></i>


</div>



<h3 className="mt-4 fw-bold">

{issue.title}

</h3>


<p className="text-muted">

{issue.description}

</p>



<hr/>


<p>

<i className="bi bi-tag"></i>

&nbsp;

<b>Category:</b> {issue.category}

</p>



<p>

<i className="bi bi-geo-alt"></i>

&nbsp;

<b>Location:</b> {issue.location}

</p>




<div className="mt-3">


<span 
className={`badge ${getStatusClass(issue.status)}`}
>

{issue.status}

</span>


</div>


</div>


</div>


</div>


))

}



</div>


</div>

)

}


export default Issues;