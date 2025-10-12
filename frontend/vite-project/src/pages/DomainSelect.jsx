import { useState } from "react";
import "../index.css"

const domains = [
  {
    name: "Business Development",
    description:
      "1. Conducting market research to identify potential sponsors.\n2. Strong negotiation skills to secure sponsorships and collaborations.\n3. Planning and executing events, along with society collaborations",
  },
  {
    name: "Coperate Relations",
    description:
      "1. Conducting in-depth research to explore and identify potential industry-academia collaboration opportunities.\n2. Strong interpersonal and communication skills.\n3. Relationship-building abilities to develop partnerships with companies, industry leaders, and potential recruiters.",
  },
  {
    name: "Management",
    description:
      "1. Market researcher\n2. Active participation and initiation skills.\n3. Time management skills.",
  },
  {
    name: "Qotend Media",
    description:
      "1. Writing impactful and engaging content \n2. Expressing creativity through design and visuals \n3. Understanding and applying social media trends\n5. Researching to support ideas and campaigns",
  },
  {
    name: "Technical",
    description:
      "1. Software Developer:- Web: (React, Express, Mongo, Typescript, Go, GIt/Github) App: (React Native, Kotlin/Java, Flutter, GIt/Github)\n2. Graphic Designing:- (Adobe Illustrator, Photoshop)\n3. Cinematography: (Videography and Photography Skills, Adobe Lightroom, Photoshop, Premier Pro)",
  },
];

export default function DomainSelection() {
    const [selected, setSelected] = useState([]);
  
    const toggleSelect = (domainName) => {
      if (selected.includes(domainName)) {
        setSelected(selected.filter((d) => d !== domainName));
      } else if (selected.length < 2) {
        setSelected([...selected, domainName]);
      }
    };
  
    const handleSubmit = () => {
      if (selected.length === 2) {
        alert("You selected: " + selected.join(", "));
      } else {
        alert("Please select exactly 2 domains.");
      }
    };
  
    return (
      <div className="domain-page">
        <h1 className="page-title">Select Your 2 Domains</h1>
  
        <div className="domain-grid">
          {domains.map((domain, idx) => (
            <div
              key={idx}
              onClick={() => toggleSelect(domain.name)}
              className={`domain-card ${
                selected.includes(domain.name) ? "selected" : ""
              }`}
            >
        
              <h2 className="domain-name">{domain.name}</h2><hr ></hr >
              <p className="domain-description">{domain.description}</p>
            </div>
          ))}
        </div>
  
        <button className="submit-btn" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    );
  }