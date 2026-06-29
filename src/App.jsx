import { act, useState } from 'react'
import './App.css'

export default function App() {
  const [isActiveGen, setIsActive] = useState(true);
  const [isActiveEdu, setIsActive2] = useState(true);
  const [isActiveExp, setIsActive3] = useState(true);
  const [genInfo, setGenInfo] = useState({name:'', email:'', phone:''});
  const [eduInfo, setEduInfo] = useState({schoolName:'', titleOfStudy:'', startDate:'', endDate:''});
  const [expInfo, setExpInfo] = useState({companyName:'', title:'', responsibilities:'', expStart:'', expEnd:''})

  const handleSubmit =(e) => {
    e.preventDefault();
    setGenInfo({...genInfo, name: e.target.inputName.value,
      email: e.target.inputEmail.value, phone: e.target.inputPhone.value}
    );
    setIsActive(!isActiveGen);
  }
  const handleSubmit2 = (e) =>{
    e.preventDefault();
    setEduInfo({...eduInfo, schoolName: e.target.inputSchool.value, titleOfStudy: e.target.inputStudy.value,
      startDate: e.target.inputEduFrom.value, endDate: e.target.inputEduTo.value}
    );
    setIsActive2(!isActiveEdu);
  }
  const handleSubmit3 = (e) =>{
    e.preventDefault();
    setExpInfo({...expInfo, companyName: e.target.compName.value, title: e.target.position.value,
      responsibilities: e.target.inputResponsibilities.value, expStart: e.target.inputExpStart.value,
      expEnd: e.target.inputExpEnd.value}
    );
    setIsActive3(!isActiveExp);
  }

  function handleEdit(){
    setIsActive(!isActiveGen);
  }
  function handleEdit2(){
    setIsActive2(!isActiveEdu);
  }
  function handleEdit3(){
    setIsActive3(!activeExp);
  }

  return(
    <>
    <h1>CV Application</h1>
    <div>
      <h2>General Information</h2>
      <GeneralInfo isActiveGen={isActiveGen} handleSubmit={handleSubmit} genInfo={genInfo} />
    </div>
    <div>
      <h2>Education informatiom</h2>
      <EducationInfo isActiveEdu={isActiveEdu} handleSubmit2={handleSubmit2} eduInfo={eduInfo} />
    </div>
    <div>
      <h2>Experience information</h2>
      <ExperienceInfo isActiveExp={isActiveExp} handleSubmit3={handleSubmit3} expInfo={expInfo} />
    </div>
    </>
    );
}

function GeneralInfo(
  {isActiveGen,
  handleSubmit,
  genInfo,
  handleEdit}
){
  if(!isActiveGen){
    return(
      <div>
        <form onSubmit={handleSubmit}>
          <label>Name </label>
          <input name='inputName' type='text' placeholder='Enter Name*' /><br />
          <label>Email  </label>
          <input name='inputEmail' type='email' placeholder='Enter Email*' /><br />
          <label>Phone Number </label>
          <input name='inputPhone' type='number' placeholder='Enter Phone Number*' /><br />
          <button type='submit'>submit</button>
        </form>
      </div>
    );
  }
    else{
      return(
        <div>
          <p>General Info</p>
          <p>Name: {genInfo.name}</p>
          <p>Email: {genInfo.email}</p>
          <p>Phone Number: {genInfo.phone}</p>
          <button type='button' onClick={handleEdit}>Edit</button>
        </div>
      );
    }
}
function EducationInfo(
  {
    isActiveEdu,
  handleSubmit2,
  eduInfo,
  handleEdit2
  }){
  if(isActiveEdu){
      return(
        <div>
          <form onSubmit={handleSubmit2}>
            <label>School Name</label>
            <input name='inputSchool' type='text' placeholder='School Name*' /><br />
            <label>Title of Study</label>
            <input name='inputStudy' type='text' placeholder='Study*' /><br />
            <label>Date of study</label><br />
            <label>From:</label>
            <input name='inputEduFrom' type='date' /><br />
            <label>To:</label>
            <input name='inputEduTo' type='date' /><br />
            <button type='submit'>submit</button>
          </form>
      </div>
      );
  }else{
    return(
      <div>
          <p>School name: {eduInfo.schoolName}</p>
          <p>Title of Study: {eduInfo.titleOfStudy}</p>
          <p>Date of StudycFrom: {eduInfo.startDate}  To: {eduInfo.endDate}</p>
          <button onClick={handleEdit2}>Edit</button>
        </div>
    );
  }
}

function ExperienceInfo({
  isActiveExp,
  handleSubmit3,
  expInfo,
  handleEdit3}){
  if(isActiveExp){
    return(
      <div>
        <form onSubmit={handleSubmit3}>
          <label>company name</label>
          <input name='compName' type='text' placeholder='company name*' /><br />
          <label>position title</label>
          <input name='position' type='text' placeholder='position title*' /><br />
          <label>main responsibilities of your jobs</label>
          <input name='inputResponsibilities' type='text' placeholder='main responsibilities*' /><br />
          <label>Date of study</label><br />
          <label>From:</label>
          <input name='inputExpStart' type='date' /><br />
          <label>To:</label>
          <input name='inputExpEnd' type='date' /><br />
          <button type='submit'>submit</button>
        </form>
      </div>
    );
  }else{
    return(
    <div>
      <p>company name: {expInfo.companyName}</p>
      <p>position title: {expInfo.title}</p>
      <p>main responsibilities of your jobs: {expInfo.responsibilities}</p>
      <p>Date of study From: {expInfo.expStart} To:  {expInfo.expEnd}</p>
      <button onClick={handleEdit3}>Edit</button>
      </div>
    );
  }
}