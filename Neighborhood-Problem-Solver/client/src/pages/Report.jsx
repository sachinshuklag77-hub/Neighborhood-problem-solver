import {useState} from "react";
import axios from "axios";


function Report(){


const [issue,setIssue]=useState({

title:"",
description:"",
category:"",
location:"",
priority:"Medium"

});



const handleChange=(e)=>{

setIssue({

...issue,

[e.target.name]:e.target.value

});

};




const submitIssue=(e)=>{

e.preventDefault();


axios.post(

"http://localhost:5000/api/issues",

issue

)

.then(()=>{

alert("Issue Submitted Successfully");


setIssue({

title:"",
description:"",
category:"",
location:"",
priority:"Medium"

});


})


.catch(()=>{

alert("Something went wrong");

});


};




return(


<div className="container mt-5 mb-5">


<div className="row align-items-center">



{/* FORM */}


<div className="col-md-7">


<div 
className="card shadow-lg border-0 p-4"
style={{
borderRadius:"20px"
}}
>


<h2 className="fw-bold mb-4">

📢 Report A Problem

</h2>


<p className="text-muted">

Help your community by reporting local issues.

</p>



<form onSubmit={submitIssue}>


<input

className="form-control mb-3"

name="title"

value={issue.title}

placeholder="Problem Title"

onChange={handleChange}

/>




<textarea

className="form-control mb-3"

rows="4"

name="description"

value={issue.description}

placeholder="Describe the problem"

onChange={handleChange}

/>




<select

className="form-control mb-3"

name="category"

value={issue.category}

onChange={handleChange}

>


<option value="">
Select Category
</option>


<option>
Road
</option>


<option>
Electricity
</option>


<option>
Garbage
</option>


<option>
Water
</option>


<option>
Other
</option>


</select>





<input

className="form-control mb-3"

name="location"

value={issue.location}

placeholder="Location"

onChange={handleChange}

/>




<select

className="form-control mb-3"

name="priority"

value={issue.priority}

onChange={handleChange}

>


<option>
Low
</option>


<option>
Medium
</option>


<option>
High
</option>


</select>




<button

className="btn btn-primary btn-lg w-100"

>

Submit Issue

</button>



</form>


</div>


</div>





{/* SIDE CARD */}



<div className="col-md-5 mt-4 mt-md-0">


<div 
className="card shadow border-0 p-4"
style={{
borderRadius:"20px"
}}
>


<h3 className="fw-bold">

Why Report?

</h3>


<div className="mt-4">


<h5>
🚧 Faster Solutions
</h5>

<p className="text-muted">
Help authorities identify problems quickly.
</p>


</div>




<div className="mt-3">


<h5>
📍 Accurate Location
</h5>

<p className="text-muted">
Provide details so issues can be solved easily.
</p>


</div>




<div className="mt-3">


<h5>
🤝 Community Impact
</h5>

<p className="text-muted">
Your report can improve everyone's daily life.
</p>


</div>



</div>


</div>



</div>


</div>


)


}


export default Report;