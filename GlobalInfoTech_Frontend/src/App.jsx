import { BrowserRouter, Route, Routes, useParams } from "react-router-dom"
import Home from "./pages/Home"
import ResortDataForm from "./pages/ResortDataForm"
import formMapper from "./utils/formMapper";
import DefaultForm from "./pages/DefaultForm";
import BusinessCategory from "./components/BusinessCategory";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BusinessDataForm from "./pages/BusinessDataForm";

const DynamicFormLoader = () => {
  const { slug } = useParams();
  const FormComponent = formMapper[slug];

  return FormComponent ? <FormComponent /> : <DefaultForm />;
};


function App() {

  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resort-data-form" element={<ResortDataForm />} />
        <Route path="/business" element={<BusinessCategory />} />
        <Route path="/form/:slug" element={<DynamicFormLoader />} />
        <Route path="/business-data-form" element={<BusinessDataForm />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
