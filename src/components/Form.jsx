import React from 'react'
import Steps from './Steps'
import Preview from './Preview'
import { useState } from 'react'



const Form = () => {

  const [formData, setFormData] = useState({
    personalDetails: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedIN: "",
      portfolio: ""
    },
    education: {
      course: "",
      college: "",
      university: "",
      yop: ""
    },
    experiance: {
      jobname: "",
      company: "",
      joblocation: "",
      duration: "",
    },
    skills: [],
    summary: ""

  })

  const [isFinished, setIsFinished] = useState(false)

  return (
    <div>
      {
        isFinished ?
          <div className=' row m-0'>
            <div className=' col-3'>

            </div>
            <div className="col-6">
              <Preview formData={formData} setFormData={setFormData} />
            </div>
            <div className=' col-3'>

            </div>
          </div>
          :
          <div className="row m-0">
            <div className="col-6">
              <Steps formData={formData} setFormData={setFormData} setIsFinished={setIsFinished} />
            </div>
            <div className="col-6">
              <Preview formData={formData} setFormData={setFormData} />
            </div>
          </div>
      }
    </div>
  )
}

export default Form