import './App.css';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './component/Header/Header';
import NotFound from './component/NotFound/NotFound';
import Footer from './component/Footer/Footer';
import Login from './component/Login/Login';
import Register from './component/Register/Register';
import Home from './component/Home/Home';
import Doctors from './component/Doctors/Doctors';
import AuthProvider from './context/AuthProvider';
import Account from './component/Account/Account';
import Appointment from './component/Appointment/Appointment';
import PrivateRoute from './PrivateRoute/PrivateRoute';
import About from './component/About/About';
import Contact from './component/Contact/Contact';
import FAQ from './component/FAQ/FAQ';
import ServiceDetails from './component/ServiceDetails/ServiceDetails';
import Services from './component/Services/Services';
import Dashboard from './component/Dashboard/Dashboard';

// Page change hole scroll ekdom upore jabe
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop></ScrollToTop>
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home></Home>} />
            <Route path="/home" element={<Home></Home>} />
            <Route path="/account" element={<Account></Account>} />
            <Route path="/about" element={<About></About>} />
            <Route path="/contact" element={<Contact></Contact>} />
            <Route path="/login" element={<Login></Login>} />
            <Route path="/doctors" element={<PrivateRoute><Doctors></Doctors></PrivateRoute>} />
            <Route path="/faq" element={<FAQ></FAQ>} />
            <Route path="/register" element={<Register></Register>} />
            <Route path="/services" element={<Services></Services>} />
            <Route path="/services/:serviceID" element={<PrivateRoute><ServiceDetails></ServiceDetails></PrivateRoute>} />
            <Route path="/appointment" element={<PrivateRoute><Appointment></Appointment></PrivateRoute>} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard></Dashboard></PrivateRoute>} />
            <Route path="*" element={<NotFound></NotFound>} />
          </Routes>
          <Footer></Footer>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;

      // <Header></Header>
      // <Banner></Banner>
      // <Services></Services>
      // <Doctors></Doctors>
      // <About></About>
      // <NotFound></NotFound>
      // <Contact></Contact>
      // <FAQ></FAQ>
      // <Appointment></Appointment>
      // <Treatment></Treatment>
      // <Review></Review>
      // <Statistics></Statistics>
      // <OurSolutions></OurSolutions>
      // <Footer></Footer>
