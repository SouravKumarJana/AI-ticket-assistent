import {Routes, Route} from "react-router-dom";
import CheckAuthWrapper from "./components/checkAuthWrapper.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import Admin from "./pages/admin.jsx";
import TicketDetails from "./pages/ticket.jsx";
import Tickets from "./pages/tickets.jsx";

const App = ()=>{
    return(
        <div>
            <Routes>
                <Route path="/signup" element={<CheckAuthWrapper protected={false}><Signup/></CheckAuthWrapper>}/>
                <Route path="/login" element={<CheckAuthWrapper protected={false}><Login/></CheckAuthWrapper>}/>
                <Route path="/admin" element={<CheckAuthWrapper protected={true}><Admin/></CheckAuthWrapper>}/>
                <Route path="/ticket/:id" element={<CheckAuthWrapper protected={true}><TicketDetails/></CheckAuthWrapper>}/>
                <Route path="/" element={<CheckAuthWrapper protected={true}><Tickets/></CheckAuthWrapper>}/>
                
            </Routes>
        </div>
    )
}

export default App;