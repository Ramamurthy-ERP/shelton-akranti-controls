// http://localhost:5173/

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", margin: 0, padding: 0 }}>

      {/* ===== HEADER ===== */}
      <header style={{
        backgroundColor: "#0A3D62",
        color: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2 style={{ margin: 0 }}>Shelton Akranti Controls</h2>
        <nav>
          <a href="#home" style={navStyle}>Home</a>
          <a href="#services" style={navStyle}>Services</a>
          <a href="#about" style={navStyle}>About</a>
          <a href="#contact" style={navStyle}>Contact</a>
        </nav>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section id="home" style={{
        padding: "80px 40px",
        textAlign: "center",
        backgroundColor: "#f4f6f8"
      }}>
        <h1 style={{ fontSize: "40px", color: "#0A3D62" }}>
          Industrial Automation & SCADA Engineering
        </h1>
        <p style={{ fontSize: "18px", color: "#052236", maxWidth: "700px", margin: "20px auto" }}>
          Solutions is a leading provider of high-integrity PLC, SCADA and Industrial Control System solutions
          with over 20 years of international commissioning and project experience
          across Oil & Gas, Energy, Manufacturing and Infrastructure sectors.
        </p>
        <button style={buttonStyle}>Get In Touch</button>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" style={{ padding: "60px 40px" }}>
        <h2 style={sectionTitle}>Our Services</h2>
        <div style= { {...gridStyle, fontSize: "18px", color: "#052236" }}>
          <ServiceCard title="PLC Programming"
            desc="Siemens, Allen Bradley, and advanced industrial control systems programming." />
          <ServiceCard title="SCADA Systems"
            desc="Design, integration and commissioning of scalable SCADA solutions." />
          <ServiceCard title="Industrial IoT"
            desc="Remote monitoring, data acquisition, and smart industrial analytics." />
          <ServiceCard title="Panel & FAT Support"
            desc="Control panel design review, FAT, SAT and commissioning support." />
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" style={{
        backgroundColor: "#f4f6f8",
        padding: "60px 40px"
      }}>
        <h2 style={sectionTitle}>About Us</h2>
        <div style={{ maxWidth: "900px", margin: "auto", textAlign: "justify",
          fontSize: "18px", color: "#052236", lineHeight: "1.6" }}>
            <p> 
          Shelton Akranti Controls builds upon the professional experience and 
          technical foundation previously developed under Akranti Automation Technology Private Limited, 
          an incorporated automation engineering firm specialising in PLC, SCADA and 
          industrial control systems prior to its statutory closure. The same engineering expertise, 
          project experience and technical team continue to deliver reliable automation and control solutions across industrial sectors.
           </p>
           <p>
           We support system integrators, solution providers and manufacturers in the design, implementation and long-term sustainability of automation and control systems that operate efficiently, scale effectively and remain future-ready.
          Every industrial environment presents unique operational challenges. Control systems often involve complex interdependencies, evolving performance expectations and critical reliability requirements beyond the original specification. Manufacturers today expect more than technical execution — they expect delivery certainty, user adoption and measurable operational value.
          Shelton Akranti Controls delivers automation engineering solutions designed to perform reliably under real-world conditions. With practical field experience across commissioning, PLC/SCADA integration and industrial system validation, we ensure smoother project execution, reduced site risk and faster operational readiness.
          Combining operational technology (OT) expertise with modern system integration practices, we help organisations build automation systems that not only function on day one, but continue to deliver resilience and performance long after go-live.

        </p>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" style={{ padding: "60px 40px", textAlign: "center" }}>
        <h2 style={sectionTitle}>Contact Us</h2>
        <p>Email: info@sheltoncontrols.co.uk</p>
        <p>Location: United Kingdom & India</p>
        <button style={buttonStyle}>Send Enquiry</button>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{
        backgroundColor: "#0A3D62",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}>
        © {new Date().getFullYear()} Shelton Akranti Controls. All rights reserved.
      </footer>

    </div>
  );
}

/* ===== COMPONENTS ===== */

function ServiceCard({ title, desc }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "20px",
      borderRadius: "8px",
      backgroundColor: "white"
    }}>
      <h3 style={{ color: "#0A3D62" }}>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

/* ===== STYLES ===== */

const navStyle = {
  marginLeft: "20px",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold"
};

const buttonStyle = {
  padding: "12px 25px",
  backgroundColor: "#0A3D62",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px"
  
};

const sectionTitle = {
  textAlign: "center",
  marginBottom: "40px",
  color: "#0A3D62"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
};

export default App;