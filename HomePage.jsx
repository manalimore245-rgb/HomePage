import React from "react";
import "./HomePage.css";
import { ShoppingBag, Search, ArrowUpRight, Flower } from "lucide-react";

function HomePage() {
  return (
    <div className="px-5">
      <nav className="d-flex align-items-center py-2 justify-content-between border-bottom border-2">
        <ul className="list-group  list-group-horizontal d-flex align-items-center justify-content-between gap-2 py-3">
          <li className="list-group-item border-0 fs-5 bg-light">Products</li>
          <li className="list-group-item border-0 fs-5 bg-light">Offers</li>
          <li className="list-group-item border-0 fs-5 bg-light">Shop</li>
          <li className="list-group-item border-0 fs-5 bg-light">About</li>
        </ul>
        <h2 className="d-flex align-items-center gap-1 fw-bold">
          <Flower size={26} color={"#6B6F57"} />
          DFTION
        </h2>
        <ul className="list-group  list-group-horizontal d-flex align-items-center justify-content-between gap-2 border-start rounded-0 border-2 px-4 py-3">
          <li className="list-group-item border-0 fs-5 d-flex align-items-center gap-2 bg-light">
            <Search size={22} /> Search
          </li>
          <li className="list-group-item border-0 fs-5 d-flex align-items-center gap-2 bg-light">
            <ShoppingBag size={22} /> Cart
          </li>
        </ul>
      </nav>

      <div className="hero d-flex flex-column container-fluid">
        <div className="container-fluid upperDiv d-flex jusify-content-between mt-5">
          <div className="w-50 fw-bold">
            <h1 className="fw-bolder" style={{ fontSize: "55px" }}>
              Simplicity is the ultimate <br />
              in sophistication
            </h1>
          </div>
          <div className="w-50 d-flex align-items-center justify-content-center">
            <p style={{ fontSize: "25px", fontWeight: "light" }}>
              A contemporary fashion brand that focuses on <br /> designing and
              producing minimalist, high-quality <br />
              clothing and accesories
            </p>
          </div>
        </div>
        <div className="container-fluid lowerDiv w-100 mt-5 d-flex gap-3">
          <div
            className="leftDIv d-flex flex-column gap-5"
            style={{ width: "45%" }}
          >
            <div className="btnDiv d-flex gap-2">
              <button className="bg-black border-black text-white p-3 px-4 rounded-pill fs-5">
                Shop now <ArrowUpRight size={22} />
              </button>
              <button className="border-black bg-white p-3 px-4 rounded-pill fs-5">
                2025 Lookbook
              </button>
            </div>
            <div
              className="w-100"
              style={{
                backgroundImage: `url(${"https://i.pinimg.com/736x/0f/94/a8/0f94a89c74a768afa0d6a31113f5d416.jpg"})`,
                backgroundSize: "cover",
                backgroundPosition: "top",
                borderRadius: "30px",
                height: "600px",
              }}
            >
              <div className="w-100 h-100 p-4 d-flex flex-column justify-content-between">
                <div className="w-100 d-flex justify-content-end">
                  <button
                    className="d-flex align-items-center justify-content-center rounded-circle bg-light border-0"
                    style={{ width: "90px", height: "90px" }}
                  >
                    <ArrowUpRight size={40} />
                  </button>
                </div>
                <div className="d-flex flex-column ">
                  <h1 className="text-white" style={{ fontSize: "55px" }}>
                    Man Collection
                  </h1>
                  <p
                    className="text-white"
                    style={{ fontSize: "30px", fontWeight: "light" }}
                  >
                    Designed to stand the test of time
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="rightDiv d-flex flex-column gap-3"
            style={{ width: "60%" }}
          >
            <div className="w-100 d-flex gap-3 ">
              <div className="w-50 d-flex flex-column gap-3">
                <div
                  className="w-100"
                  style={{
                    backgroundImage: `url(${"https://i.pinimg.com/1200x/77/c9/9b/77c99b4bfc08c70b6b9ae1bc27eb5e99.jpg"})`,
                    backgroundSize: "cover",
                    backgroundPosition: "top",
                    borderRadius: "30px",
                    height: "350px",
                  }}
                >
                  <div className="w-100 h-100 d-flex align-items-end jusify-content-center p-4">
                    <h1 className="text-white" style={{ fontSize: "48px" }}>
                      Women <br />
                      Collection
                    </h1>
                  </div>
                </div>
                <div
                  className="d-flex flex-column w-100 p-4 gap-3"
                  style={{
                    height: "350px",
                    borderRadius: "30px",
                    backgroundColor: "#c1cd8bff",
                  }}
                >
                  <button className="bg-transparent border w-50 border-black text-black px-3 py-2 rounded-pill fs-5">
                    Special offer
                  </button>
                  <h1 className="text-black" style={{ fontSize: "45px" }}>
                    Save 20% off this <br />
                    holiday season using the code Y2025
                  </h1>
                </div>
              </div>
              <div
                className="w-50 position-relative overflow-hidden"
                style={{
                  borderRadius: "30px",
                  height: "720px",
                }}
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{ objectFit: "cover" }}
                >
                  <source
                    src="https://v1.pinimg.com/videos/iht/hls/eb/bd/aa/ebbdaaa759e439cca326d4096286575b.m3u8"
                    type="application/x-mpegURL"
                  />
                </video>
                <div className="position-relative w-100 h-100 d-flex align-items-end justify-content-center p-5">
                  <div className="d-flex flex-column w-100">
                    <h1 className="text-white" style={{ fontSize: "55px" }}>
                      Girl's Top
                    </h1>
                    <p
                      className="text-white"
                      style={{ fontSize: "30px", fontWeight: "300" }}
                    >
                      Mysterious everyday
                    </p>
                    <button className="bg-transparent border w-50 border-white text-white p-3 rounded-pill fs-6">
                      Shop now <ArrowUpRight size={22} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
