import {Link} from "react-router-dom";


function Navbar(){

return(

<nav 
className="navbar navbar-expand-lg navbar-dark shadow"
style={{
background:"linear-gradient(90deg,#0f172a,#2563eb)"
}}
>

<div className="container">


<Link 
className="navbar-brand fw-bold fs-3"
to="/"
>

🏙️ Neighborhood Solver

</Link>



<div>


<Link 
className="btn btn-outline-light rounded-pill me-2"
to="/"
>

Home

</Link>



<Link 
className="btn btn-outline-light rounded-pill me-2"
to="/report"
>

Report

</Link>



<Link 
className="btn btn-outline-light rounded-pill me-2"
to="/issues"
>

Issues

</Link>



<Link 
className="btn btn-warning rounded-pill"
to="/admin"
>

Admin

</Link>



</div>


</div>


</nav>

)

}


export default Navbar;