import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';

import Home from './Pages/HomePage';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import About from './Pages/about'; 
import LevelPage from './Pages/LevelPage';
import Instructions from './Pages/Instructions';  
import Countdown from './Pages/Countdown';
import Easy from './Pages/Easy';
import Hard from './Pages/Hard';
import Medium from './Pages/Medium';
import Profile from './Pages/Profile';
import ForgotPassword from './Pages/ForgotPassword'
import ResetPassword from './Pages/ResetPassword'
import IndiaMap from './Pages/IndiaMap';
import Avatar from './Pages/Avatar';  
function App() {
  return (
  
    <div className="App">
      <Routes>
        
        <Route path='/' element= {<Navigate to="/login"/>}/>
        <Route path='/Login' element= {<Login/>}/>
        <Route path='/Signup' element= {<Signup/>}/>
        <Route path='/HomePage' element= {<Home/>}/>
        <Route path="/about" element={<About/>} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/LevelPage" element={<LevelPage/>}   />
        <Route path="/Instructions" element={<Instructions/>}   />
        <Route path="/Countdown" element={<Countdown/>}   />
        <Route path="/Easy" element={<Easy/>}   />
        <Route path="/Hard" element={<Hard/>} />
        <Route path="/Medium" element={<Medium/>} />
        <Route path='/ForgotPassword' element= {<ForgotPassword/>}/>
        <Route path="/ResetPassword/:token" element={<ResetPassword/>}/>
        <Route path="/IndiaMap" element={<IndiaMap/>} />
        <Route path="/Avatar" element={<Avatar/>} />
      </Routes>
    </div>
  );
}

export default App;
