import React from "react";
 


function Footer() {
  let background_url =  "/background.jpg";
  let style = {
    position: "relative",
    backgroundImage: `url(${background_url})`,
    color: "white",
    zIndex: 10,
    marginTop: "auto",  
  };

  const style2 = {};

  return (
    <>
      <footer
        className="text-center text-lg-start bg-light text-muted"
        style={style}
      >
        <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom"></section>
        <section className="">
          <div
            className="container text-center text-md-start mt-5"
            style={{ fontSize: 20 }}
          >
            <div className="row mt-3">
              <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
                <h6 className="text-uppercase fw-bold mb-4">
                  <i className="fas fa-gem me-3" style={{ fontSize: 20 , color : "white" }}>

                  ❖S𝒊𝒍𝒆𝒏𝒕々𝒌𝒊𝒍𝒍𝒆𝒓࿐
                  </i>
                </h6>
                <p style={{ color: "#6c757d" }}>
                  Atom Reaction rules, strategy guides and free browser games, plus gameplay videos and projects by Swapnil Shah.
                </p>
              </div>
              <div
                className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4 text-light"
                style={style2}
              >
                <h6 className="text-uppercase fw-bold mb-4">Connect with me</h6>
                <li>
                  <a
                    className=" "
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.instagram.com/ig_silentkiller_op/"
                    style={{ textDecoration: "none", color: "#6c757d"  }}
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    className=""
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.youtube.com/@silentkillerop"
                    style={{ textDecoration: "none", color: "#6c757d" }}
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    className=""
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://twitter.com/swapnilshah102"
                    style={{ textDecoration: "none", color: "#6c757d" }}
                  >
                    Twitter
                  </a>
                </li>
              </div>
              <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4 text-light">
                <h6 className="text-uppercase fw-bold mb-4">Contact Me</h6>
                <p>
                  <i className="fas fa-envelope me-3"></i>
                  <a
                    href="mailto:silentkillerop123@protonmail.com"
                    style={{ textDecoration: "none", color: "#6c757d" }}
                  >
                    silentkillerop123@protonmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
        <div
          className="text-center p-4 text-light"
          style={{ backgroundColor: (0, 0, 0, 0.05) }}
        >
          <nav aria-label="Footer" className="footer-links">
            <a href="https://atomreaction.in/how-to-play">How to play</a>
            <a href="https://atomreaction.in/chain-reaction-strategy">Strategy</a>
            <a href="/games">Games</a>
            <a href="/projects">Projects</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms</a>
          </nav>
          © {new Date().getFullYear()} Copyright: {"\t"}
          <a className="text-reset fw-bold" href="https://silentkillerop.me/">
            silentkillerop.me
          </a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
