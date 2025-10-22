import React from 'react'
import "./Landing.css"
import Button from '@mui/material/Button';
import { Link }  from 'react-router-dom';

const Landing = () => {
  return (
    <div>
      <section id='bg1'>
        <div className='row'>
          <div className="col-4"></div>
          <div className="col-4 box text-center border rounded ">
            <h3 className=' fw-bolder'>Designed to get hired.</h3>
            <h4 className=' fw-bold'>Your skills, your story, your next jod all in one.</h4>
            <Link to={"/resumeGenerator"}>
              <Button className=' mt-3' sx={{ background: 'rgb(62, 156, 156)' }} variant="contained">Make Your Resume</Button>
            </Link>          
          </div>
          <div className="col-4"></div>
        </div>
      </section>
      <section>
        <div className=' text-center mt-5 mb-5'>
          <h1 className=' fw-bolder'>Tools</h1>
          <div className='row mt-5' >
            <div className="col-6 text-start">
              <div className=' ps-5'>
                <h3>Resume</h3>
                <p>
                  Create unlimited new resumes and easily edit them afterwards.
                </p>
                <h3>
                  Cover Letters
                </h3>
                <p>
                  Easily write professional cover letters.
                </p>
                <h3>Jobs</h3>

                <p>
                  Automatically receive new and relevant job postings.

                </p>
                <h3>
                  Applications

                </h3>
                <p>
                  Effortlessly manage and track your job applications in an organized manner.

                </p>
              </div>         </div>
            <div className="col-6">
              <img src="https://t3.ftcdn.net/jpg/02/08/75/34/360_F_208753444_wxbyQdNk3HptqXepy0bW32KUvqh1jZ7V.jpg" alt="" />
            </div>
          </div>
        </div>
      </section>
      <section id='bg2'>
      </section>
      <section>
        <div className=' text-center mt-5 mb-5'>
          <h1 className=' fw-bolder'>Testimony</h1>
          <div className='row mt-5 ms-2' >
            <div className="col-6 text-start ps-5">
              <h2 className=' mb-4'>Trusted by professionals worldwide.</h2>

              <p className=' lh-lg'>
                At LiveCareer, we don't just help you create resumes — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.

                In fact, users who used LiveCareer reported getting hired an average of 48 days faster.

                Join thousands of job-seekers who’ve fast-tracked their careers with a resume that truly stands out.
              </p>
            </div>
            <div className="col-6 fle">
              <div className="row mb-3">
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
              </div>
              <div className="row mb-3">
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
              </div>
              <div className="row mb-3">
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
              </div>
              <div className="row">
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
                <div className="col-3"><img style={{ height: "100px", width: "" }} src="https://img.freepik.com/premium-photo/happy-company-employee-holding-phones_1106493-232726.jpg" alt="" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing