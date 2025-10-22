import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { addResumeAPI } from '../services/allAPI';
import Swal from 'sweetalert2'



const steps = ['Basic Information', 'Contact Details', 'Education', 'Work Experiance', 'Skills and Certifications', 'Review and Submit'];


const Steps = ({ formData, setFormData,setIsFinished }) => {

    console.log(formData);
    const { personalDetails, education, experiance, skills, summary } = formData


    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());

    //state for skill
    const [addSkill, setAddSkill] = useState("")
    //for sugesstions
    const sugg = ['java', 'javaScript', 'HTML']

    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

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

        setFormData({ ...formData, skills: skills.filter(item => item !== data) })

    }

    const renderStepContent = (step) => {
        switch (step) {
            case 0: return (
                <div>
                    <h3>Personal Information</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-name" label="Name" variant="standard" value={formData?.personalDetails.name} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, name: e.target.value } })} />
                        <TextField id="standard-job" label="Job Title" variant="standard" value={formData?.personalDetails.jobTitle} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, jobTitle: e.target.value } })} />
                        <TextField id="standard-location" label="Location" variant="standard" value={formData?.personalDetails.location} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, location: e.target.value } })} />
                    </div>
                </div>
            )
            case 1: return (
                <div>
                    <h3>Contact Information</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-email" label="Email" variant="standard" value={formData?.personalDetails.email} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, email: e.target.value } })} />
                        <TextField id="standard-phone" label="Phone Number" variant="standard" value={formData?.personalDetails.phone} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, phone: e.target.value } })} />
                        <TextField id="standard-github" label="Github Link" variant="standard" value={formData?.personalDetails.github} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, github: e.target.value } })} />
                        <TextField id="standard-linkedin" label="Linkedin Profile Link" variant="standard" value={formData?.personalDetails.linkedIN} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, linkedIN: e.target.value } })} />
                        <TextField id="standard-portfolio" label="Portfolio Link" variant="standard" value={formData?.personalDetails.portfolio} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, portfolio: e.target.value } })} />
                    </div>
                </div>
            )
            case 2: return (
                <div>
                    <h3>Education</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-course" label="Course" variant="standard" value={formData?.education.course} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, course: e.target.value } })} />
                        <TextField id="standard-college" label="College" variant="standard" value={formData?.education.college} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, college: e.target.value } })} />
                        <TextField id="standard-university" label="University" variant="standard" value={formData?.education.university} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, university: e.target.value } })} />
                        <TextField id="standard-year" label="Year of passout" variant="standard" value={formData?.education.yop} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, yop: e.target.value } })} />

                    </div>
                </div>
            )
            case 3: return (
                <div>
                    <h3>Work Experiance</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-jobName" label="Job or Internship" variant="standard" value={formData?.experiance.jobname} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, jobname: e.target.value } })} />
                        <TextField id="standard-company" label="Company name" variant="standard" value={formData?.experiance.company} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, company: e.target.value } })} />
                        <TextField id="standard-jobLocation" label="Location" variant="standard" value={formData?.experiance.joblocation} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, joblocation: e.target.value } })} />
                        <TextField id="standard-duration" label="Duration" variant="standard" value={formData?.experiance.duration} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, duration: e.target.value } })} />

                    </div>
                </div>
            )
            case 4: return (
                <div className=' ps-2'>
                    <h3>Skills</h3>
                    <Box sx={{ width: '100%' }}>
                        <Stack spacing={2}>
                            <TextField onChange={e => setAddSkill(e.target.value)} id="standard-skills" label="Add Skill" variant="standard" />
                            <Button onClick={() => addSkilll(addSkill)} sx={{ maxWidth: "40px" }} variant='text'>Add</Button>
                        </Stack>
                        <div>
                            <h5 className=' mt-2'>Suggetions:</h5>
                            {sugg?.map(item => (
                                <Button onClick={() => addSkilll(item)} className=' me-2' variant="outlined" size='small'>{item}</Button>
                            ))}

                        </div>
                        <div>
                            <h5 className=' mt-4'>Added Skills</h5>
                            {
                                skills.length > 0 ? skills.map((item, index) => (
                                    <span key={index} className=' btn btn-primary p-1 ps-2 pe-0 me-1'>{item} <button onClick={() => handleRemoveSkill(item)} className=' ms-2 btn btn-danger ps-1 pe-1 me-2 pt-0 pb-0 text-white'>X</button></span>
                                )) : ""
                            }
                        </div>
                    </Box>
                </div>
            )
            case 5: return (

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
                            value={formData?.summary}
                            onChange={e => setFormData({ ...formData, summary: e.target.value })}
                        />
                    </div>
                </div>

            )
            default: return null
        }
    }

    return (
        <div>
            <Box sx={{ width: '100%' }}>
                <Stepper activeStep={activeStep}>
                    {steps.map((label, index) => {
                        const stepProps = {};
                        const labelProps = {};
                        //   if (isStepOptional(index)) {
                        //     labelProps.optional = (
                        //       <Typography variant="caption">Optional</Typography>
                        //     );
                        //   }
                        if (isStepSkipped(index)) {
                            stepProps.completed = false;
                        }
                        return (
                            <Step key={label} {...stepProps}>
                                <StepLabel {...labelProps}>{label}</StepLabel>
                            </Step>
                        );
                    })}
                </Stepper>
                {activeStep === steps.length ? (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            All steps completed - you&apos;re finished
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleReset}>Reset</Button>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                        <Box>
                            {renderStepContent(activeStep)}
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            {isStepOptional(activeStep) && (
                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                    Skip
                                </Button>
                            )}
                            <Button>
                                {activeStep === steps.length - 1 ?
                                    (
                                        <button className='btn' onClick={handleAddResume}>Finish</button>
                                    )
                                    :
                                    (
                                        <button className='btn' onClick={handleNext}>Next</button>
                                    )
                                }
                            </Button>
                        </Box>
                    </React.Fragment>
                )}
            </Box>
        </div >
    )
}

export default Steps