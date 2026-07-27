const express=require("express");

const router=express.Router();


const {
    createIssue,
    getAllIssues,
    updateIssueStatus
}=require("../controllers/issueController");


router.post("/",createIssue);

router.get("/",getAllIssues);

router.put("/:id",updateIssueStatus);



module.exports=router;