import React from 'react'
import { Button } from '@mui/material';
import { RiFileEditFill } from "react-icons/ri";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Swal from 'sweetalert2'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: "80vh",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
};




const Edit =  ({ resumeId, onUpdate }) => {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  
      const handleNext = () => {
          let newSkipped = skipped;
          if (isStepSkipped(activeStep)) {
              newSkipped = new Set(newSkipped.values());
              newSkipped.delete(activeStep);
          }
  
          setActiveStep((prevActiveStep) => prevActiveStep + 1);
          setSkipped(newSkipped);
      };
  
      const handleBack = () => {
          setActiveStep((prevActiveStep) => prevActiveStep - 1);
      };
  
      const handleSkip = () => {
          if (!isStepOptional(activeStep)) {
              // You probably want to guard against something like this,
              // it should never occur unless someone's actively trying to break something.
              throw new Error("You can't skip a step that isn't optional.");
          }
  
          setActiveStep((prevActiveStep) => prevActiveStep + 1);
          setSkipped((prevSkipped) => {
              const newSkipped = new Set(prevSkipped.values());
              newSkipped.add(activeStep);
              return newSkipped;
          });
      };
  
      const handleReset = () => {
          setActiveStep(0);
      };
  
      const addSkilll = (skill) => {
          console.log(skill);
          if (formData.skills.includes(skill)) {
              alert("Skill already exist")
          } else {
              setFormData(data => ({ ...data, skills: [...data.skills, skill] }))
          }
  
  
      }
  
      const handleAddResume = async () => {
          try {
              const result = await addResumeAPI(formData)
              //console.log(result);
              Swal.fire({
                  title: 'Success',
                  text: 'Resume Added Successfuly',
                  icon: 'success',
                  confirmButtonText: 'Back'
              })
              setIsFinished(true)
          }
          catch (err) {
              //console.log(err);
              Swal.fire({
                  title: 'Error!',
                  text: 'Do you want to continue',
                  icon: 'error',
                  confirmButtonText: 'Cool'
              })
  
          }
  
      }
  
      const handleRemoveSkill = (data) => {
        setResumeDetails(prev => ({ ...prev, skills: prev.skills.filter(item => item !== data) }));
      }

      const updateResume = async() => {
        const result = await updateResumeAPI(resumeDetails._id,resumeDetails);
        console.log(result);
        if(result.status===200){
          Swal.fire({
            title: 'Success',
            text: 'Resume Updated Successfuly',
            icon: 'success',
            confirmButtonText: 'Back'
        });
        handleClose();
        }else{
          Swal.fire({
            title: 'Error!',
            text: 'Failed to update resume',
            icon: 'error',
            confirmButtonText: 'Cool' 
        });
        }
        useEffect(() => {
          fetchResumeDetails();
        }, []);
      }

  return (
    <div>
      <Button onClick={handleOpen} className=' fs-3'><RiFileEditFill /></Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>
            <div>
              <h3>Personal Information</h3>
              <div className=' d-flex row ms-2'>
                <TextField 
                onChange={e=>setResumeDetails({...resumeDetails,name:{}})}
                id="standard-name" label="Name" variant="standard" />
                <TextField id="standard-job" label="Job Title" variant="standard" />
                <TextField id="standard-location" label="Location" variant="standard" />

              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>
            <div>
              <h3>Contact Information</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-email" label="Email" variant="standard" />
                <TextField id="standard-phone" label="Phone Number" variant="standard" />
                <TextField id="standard-github" label="Github Link" variant="standard" />
                <TextField id="standard-linkedin" label="Linkedin Profile Link" variant="standard" />
                <TextField id="standard-portfolio" label="Portfolio Link" variant="standard" />

              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div>
              <h3>Education</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-course" label="Course" variant="standard" />
                <TextField id="standard-college" label="College" variant="standard" />
                <TextField id="standard-university" label="University" variant="standard" />
                <TextField id="standard-year" label="Year of passout" variant="standard" />

              </div>
            </div>

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div>
              <h3>Work Experiance</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-jobName" label="Job or Internship" variant="standard" />
                <TextField id="standard-company" label="Company name" variant="standard" />
                <TextField id="standard-jobLocation" label="Location" variant="standard" />
                <TextField id="standard-duration" label="Duration" variant="standard" />

              </div>
            </div>

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div className=' ps-2'>
              <h3>Skills</h3>
              <Box sx={{ width: '100%' }}>
                <Stack spacing={2}>
                  <TextField  onChange={e => setAddSkill(e.target.value)} id="standard-skills" label="Add Skill" variant="standard" />
                  <Button onClick={()=> addSkilll(item)} sx={{ maxWidth: "40px" }} variant='text'>Add</Button>
                </Stack>
                <div>
                  <h5>Suggetions:</h5>
                  <Button variant="outlined" size='small'>React</Button>
                </div>
              </Box>
            </div>

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div>
              <h3>Professional Summary</h3>
              <div className=' d-flex row p-3'>
                <TextField
                  id="standard-multiline-static"
                  label="Write a short summary of yourself"
                  multiline
                  rows={4}
                  defaultValue="Eg: I am passionate professional full stack developer."
                  variant="standard"
                />
              </div>
            </div>
          </Typography>
          <Button>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit