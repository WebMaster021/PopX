import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import LandingScreen from "./pages/LandingScreen";
import LoginScreen from "./pages/LoginScreen";
import SignUpScreen from "./pages/SignUpScreen";
import ProfileScreen from "./pages/ProfileScreen";

const App = () => {
    return (
        <Router>
                <Routes>
                    <Route path="/" element={<LandingScreen />} />
                    <Route path="/login-screen" element={<LoginScreen />}/>
                    <Route path="/signup-screen" element={<SignUpScreen />}/>
                    <Route path="/profile-screen" element={<ProfileScreen />}/>
                </Routes>
        </Router>
    )
};

export default App;