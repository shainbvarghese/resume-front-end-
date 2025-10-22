import React from 'react'
import { FaFileDownload } from "react-icons/fa";
import { RiFileEditFill } from "react-icons/ri";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';


const ResumeGenerator = () => {
  return (
    <div>
      <div style={{ width: "100%", height: "550px" }} className=' text-center'>
        <h3 className=' mt-5'>Create a job-winning resume in minutes</h3>
        <div className="row mt-5 ">
          <div className="col-6 d-flex justify-content-evenly">
            <div style={{ width: "450px", height: "300px" }} className='shadow border rounded'>
              <RiFileEditFill className=' mt-5 fs-1 my-3 text-danger mb-5'/>
              <h5>Add your information</h5>
              <p>Add pre written examples of each section</p>
              <p>Step 1</p>
            </div>
          </div>
          <div className="col-6 d-flex justify-content-evenly">
            <div style={{ width: "450px", height: "300px" }} className=' shadow border rounded'>
              <FaFileDownload className=' mt-5 fs-1 my-3 text-primary mb-5' />

              <h5>Download your resume</h5>
              <p>Download and start applying</p>
              <p>Step 2</p>
            </div>
          </div>
        </div>
        <Link to={"/form"}><Button className=' mt-5' variant="contained">Let's Start</Button></Link>


      </div>
    </div>
  )
}

export default ResumeGenerator