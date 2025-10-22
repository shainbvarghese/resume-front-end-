import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import { Button } from '@mui/material';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link, Divider } from '@mui/material';
import Edit from "./Edit"
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addResumeHistoryAPI } from '../services/allAPI';
import { data } from 'react-router-dom';
//import { image } from 'html2canvas/dist/types/css/types/image';


const Preview = ({ formData, setFormData }) => {

  const [visible, setvisible] = useState(false)

  const { personalDetails, education, experiance, skills, summary } = formData
  const [resumeId, setResumeId] = useState("")

  const [updateData, setUpdateData] = useState(false)

  const downloadPdf = async () => {

    //alert("downloaded")

    const input = document.getElementById("result")//get element by its id
    const canvas = await html2canvas(input, { scale: 2 })// converting it to canvas
    const imgData = canvas.toDataURL("image/png")// converting to image url

    //creating pdf

    const pdf = new jsPDF('p', 'mm', 'a4')//create object
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeigth = (canvas.height * pdfWidth) / canvas.width

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeigth)
    pdf.save("resume.pdf")


    try {

      const res = await addResumeHistoryAPI(formData)
      console.log(res);
      setResumeId(res.data.id)
      setvisible(true)

    } catch (err) {
      console.log(err);

    }


  }

  const handleUpdateData = (data) => {
    setUpdateData(data)
  }

  return (
    <div className=' p-4'>

      {
        visible ?
          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Button onClick={downloadPdf} className=' fs-3'><FaFileDownload /></Button>
            <Edit resumeId={resumeId} onUpdate={handleUpdateData} />
            <Link href="/history"><Button className=' fs-3'><FaHistory /></Button></Link>


          </Stack>

          :

          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Button onClick={downloadPdf} className=' fs-3'><FaFileDownload /></Button>
            {/* <Edit resumeId={resumeId}/>
        <Link href="/history"><Button className=' fs-3'><FaHistory /></Button></Link> */}


          </Stack>

      }

      {/* box */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: '100%',
            maxWidth: 700,
            // height: 200,
            marginTop: 5,
            padding: 5,
            borderRadius: 2,
            boxSizing: 'border-box'
          },
        }}
      >
        <Paper id="result" elevation={5} className=' text-center'>

          {
            updateData ?
              <Typography variant="h4" align='center' component='h2'>
                {updateData.personalDetails.name || "Name"}
              </Typography>
              :
              <Typography variant="h4" align='center' component='h2'>
                {formData.personalDetails.name || "Name"}
              </Typography>
          }


          {
            updateData ?
              <Typography variant="subtitle1" align='center' color='#00b0ff' >
                {updateData.personalDetails.jobTitle || "Job"}
              </Typography>
              :
              <Typography variant="subtitle1" align='center' color='#00b0ff' >
                {formData.personalDetails.jobTitle || "Job"}
              </Typography>
          }


          {
            updateData ?
              <Typography variant="body1" align='center' >
                {updateData.personalDetails.email || "user@gmail.com"} | {updateData.personalDetails.phone || "98765432"} | {updateData.personalDetails.location || "kochi"}
              </Typography>
              :
              <Typography variant="body1" align='center' >
                {formData.personalDetails.email || "user@gmail.com"} | {formData.personalDetails.phone || "98765432"} | {formData.personalDetails.location || "kochi"}
              </Typography>
          }


          {
            updateData ?
              <Typography variant="body2" align='center' mb={3} >
                <Link href={updateData.personalDetails.github} target="_blank" className=' me-2' >Github</Link>
                <Link href={updateData.personalDetails.linkedIN} target="_blank" className=' me-2'>LinkedIn</Link>
                <Link href={updateData.personalDetails.portfolio} target="_blank" >Portfolio</Link>
              </Typography>
              :
              <Typography variant="body2" align='center' mb={3} >
                <Link href={formData.personalDetails.github} target="_blank" className=' me-2' >Github</Link>
                <Link href={formData.personalDetails.linkedIN} target="_blank" className=' me-2'>LinkedIn</Link>
                <Link href={formData.personalDetails.portfolio} target="_blank" >Portfolio</Link>
              </Typography>
          }


          {/* Summary */}
          <Divider className=' mt-4'>Summary</Divider>
          {
            updateData ?
              <Typography align='center' >
                {updateData.summary || "I am passionate professional full stack developer."}
              </Typography>
              :
              <Typography align='center' >
                {formData.summary || "I am passionate professional full stack developer."}
              </Typography>
          }

          {/* Education */}
          <Divider className=' mt-4'>Education</Divider>
          {
            updateData ?
              <Typography align='center' variant='h6' >
                {updateData.education.course || "Course"}
              </Typography>
              :
              <Typography align='center' variant='h6' >
                {formData.education.course || "Course"}
              </Typography>
          }


          {
            updateData ?
              <Typography>{updateData.education.college || "College "}| {updateData.education.university || "University"} | {updateData.education.yop || "2025"}</Typography>
              :
              <Typography>{formData.education.college || "College "}| {formData.education.university || "University"} | {formData.education.yop || "2025"}</Typography>

          }


          {/* professional experiance */}
          <Divider className=' mt-4'>Professional Experiance</Divider>
          {
            updateData ?
              <Typography align='center' variant='h6' >
                {updateData.experiance.jobname || "Job"}
              </Typography>
              :
              <Typography align='center' variant='h6' >
                {formData.experiance.jobname || "Job"}
              </Typography>
          }
          {updateData ?
           <Typography>{updateData.experiance.company || "Company"} | {updateData.experiance.joblocation || "Location"} | {updateData.experiance.duration || "Duration"}</Typography>

            :
            <Typography>{formData.experiance.company || "Company"} | {formData.experiance.joblocation || "Location"} | {formData.experiance.duration || "Duration"}</Typography>

          }
          {/* Skills */}
          <Divider className=' mt-4 mb-2'>Skills</Divider>
          {
            updateData?
            <Stack direction={'row'} justifyContent={'space-evenly'} sx={{ flexWrap: "wrap" }}>

            {updateData?.skills?.length > 0 ? updateData.skills.map(item => (
              <Button variant='contained'>{item}</Button>
            )) : ""}
          </Stack>
          :
          <Stack direction={'row'} justifyContent={'space-evenly'} sx={{ flexWrap: "wrap" }}>

            {skills.length > 0 ? skills.map(item => (
              <Button variant='contained'>{item}</Button>
            )) : ""}
          </Stack>
          }

        </Paper>
      </Box>

    </div>
  )
}

export default Preview