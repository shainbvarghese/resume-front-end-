import React, { useEffect, useState } from 'react'
import { Button } from '@mui/material';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link, Divider } from '@mui/material';
import { FaTrash } from "react-icons/fa";
import { getHistoryAPI, deleteHistoryAPI } from '../services/allAPI';


const History = () => {

  const [history, setHistory] = useState([])

  const getHistory = async () => {

    const result = await getHistoryAPI()
    console.log(result);
    setHistory(result.data)

  }

  //console.log(history);

  const deleteHistory = async (id) => {


    const result = await deleteHistoryAPI(id)
    console.log(result);
    getHistory()

  }

  useEffect(() => {

    getHistory()

  }, [])


  return (
    <div>
      <Typography variant="h4" mt={4} component="h2" align='center'>
        Resume Download History
      </Typography>
      <div className=' d-flex flex-wrap justify-content-evenly'>
        {
          history.length > 0 ?
  
            history.map((item) => (
  
              <Paper elevation={5} className=' text-center' sx={{ width: 400, p: 5, m: 3 }}>
  
                <div className=' w-100 text-end mb-3'><FaTrash onClick={() => deleteHistory(item?.id)} className=' mt-auto text-danger' /></div>
  
                <Typography variant="h4" align='center' component='h2'>
                  {item.personalDetails.name}
                </Typography>
                <Typography variant="subtitle1" align='center' color='#00b0ff' >
                  {item.experiance.jobname}
                </Typography>
                <Typography variant="body1" align='center' >
                  {item.personalDetails.email} | {item.personalDetails.phone} | {item.personalDetails.location}
                </Typography>
                <Typography variant="body2" align='center' mb={3} >
                  <Link href="#" className=' me-2' >Github</Link>
                  <Link href="#" className=' me-2'>LinkedIn</Link>
                  <Link href="#" >Portfolio</Link>
                </Typography>
              </Paper>
  
            ))
            :
  
            <h3>No history</h3>
  
        }
      </div>
    </div>
  )
}

export default History