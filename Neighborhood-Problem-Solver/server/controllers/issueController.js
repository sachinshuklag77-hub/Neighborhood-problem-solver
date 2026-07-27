const db = require("../config/db");


// create issue

exports.createIssue = (req,res)=>{

    const {
    title,
    description,
    category,
    location,
    priority
    }=req.body;


    const sql = 
    `INSERT INTO issues 
    (title,description,category,location,status,priority)
    VALUES (?,?,?,?,?,?)`;


    db.query(
        sql,
        [
        title,
        description,
        category,
        location,
        "Pending",
        priority
        ],

        (err,result)=>{

            if(err){
                return res.status(500)
                .json({
                    message:"Error creating issue"
                });
            }


            res.json({
                message:"Issue created successfully"
            });

        }
    );
};




// get all issues

exports.getAllIssues=(req,res)=>{


    const sql="SELECT * FROM issues";


    db.query(sql,(err,result)=>{

        if(err){
            return res.status(500)
            .json({
                message:"Error fetching issues"
            });
        }


        res.json(result);

    });

};

// Update issue status

exports.updateIssueStatus = (req,res)=>{

    const {status}=req.body;

    const {id}=req.params;


    const sql=
    "UPDATE issues SET status=? WHERE id=?";


    db.query(
        sql,
        [status,id],

        (err,result)=>{

            if(err){

                return res.status(500)
                .json({
                    message:"Error updating status"
                });

            }


            res.json({
                message:"Status updated successfully"
            });


        }
    );

};