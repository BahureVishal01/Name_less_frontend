import { useState } from 'react';
import './App.css';
import About from './components/About';
import JobList from './pages/JobList';
import Navbar from './components/Navbar';

function App() {
  const [filters, setFilters] = useState({
      page: 1,
      limit: 5,
      employmentType:"",
      workExperience: "" ,
      jobTitle: "",
      location: "",
    });
  return (
     <>
      <Navbar />
      {/* Pass filters and setter to About */}
      <About filters={filters} setFilters={setFilters} />
      <div className="min-h-screen p-6 bg-gray-50">
        {/* Pass filters to JobList */}
        <JobList filters={filters} setFilters={setFilters} />
      </div>
    </>
  );
}

export default App;
