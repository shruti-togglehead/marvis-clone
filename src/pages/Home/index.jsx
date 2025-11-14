import "./home.scss";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { jaw, tp1, tp2, tp4, tp5, tpBottom3, tpTop3 } from "../../assets";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const Home = () => {
  const homeRef = useRef(null);

  const cursorRef = useRef(null);
  const scrollWindowRef = useRef(null);
  const jawImgRef = useRef(null);
  const jawTextRef = useRef(null);
  const toothpasteImgRef = useRef(null);

  useGSAP(() => {
    const xTo = gsap.quickTo(cursorRef.current, "x", {
      duration: 0.2,
      ease: "power3",
    });
    const yTo = gsap.quickTo(cursorRef.current, "y", {
      duration: 0.2,
      ease: "power3",
    });

    window.addEventListener("mousemove", (e) => {
      xTo(e.x);
      yTo(e.y);
    });
  }, []);

  useGSAP(() => {
    const rgb = { r: 222, g: 192, b: 249 };
    const homeScroll = gsap.timeline({
      scrollTrigger: {
        trigger: scrollWindowRef.current,
        pin: true,
        start: "top 15%",
        end: "+=3000",
        scrub: 2,
        // markers: true,
        fastScrollEnd: 2000,
        preventOverlaps: true,
      },
    });
    gsap.set(".toothpaste", { opacity: 1, translateY: "100%" });
    homeScroll
      .fromTo(
        jawImgRef.current,
        { scale: 1, opacity: 1 },
        {
          keyframes: [
            {
              scale: 8,
              zIndex: 100,
              at: 0.8,
            },
            {
              scale: 9,
              opacity: 0,
              at: 1,
            },
          ],
        }
      )
      .to(
        rgb,
        {
          r: 33,
          g: 42,
          b: 91,
          // duration: 2,
          ease: "none",
          onUpdate: () => {
            const color = `rgb(${Math.round(rgb.r)}, ${Math.round(
              rgb.g
            )}, ${Math.round(rgb.b)})`;
            homeRef.current.style.backgroundColor = color;
          },
        },
        "<"
      )
      .to(
        jawTextRef.current,
        {
          keyframes: [
            {
              translateY: "-75%",
            },
            {
              opacity: 1,
              at: -1,
            },
          ],
        },
        "<10%"
      )
      .to(jawTextRef.current, {
        translateY: "-175%",
        duration: 1.5,
        ease: "power1",
      })
      .to(
        ".toothpaste",
        {
          translateY: "-15%",
          stagger: 0.1,
        },
        "<20%"
      )
      .to(
        rgb,
        {
          r: 222,
          g: 192,
          b: 249,
          // duration: 2,
          ease: "none",
          onUpdate: () => {
            const color = `rgb(${Math.round(rgb.r)}, ${Math.round(
              rgb.g
            )}, ${Math.round(rgb.b)})`;
            homeRef.current.style.backgroundColor = color;
          },
        },
        "<"
      )
      .to(".main_product", {
        scale: 1.25,
        translateY: "-50%",
      })
      .to(
        ".side_product",
        {
          translateY: "-150%",
          stagger: 0.2,
        },
        "<20%"
      )
      .to(
        ".top",
        {
          translateY: "-42.5%",
        },
        "<80%"
      )
      .to(
        ".bottom",
        {
          translateY: "18%",
        },
        "<"
      )
      .to(
        ".toothpaste_text_wrapper",
        {
          translateY: "-60%",
        },
        "<50%"
      )
      .to(".toothpaste_text_wrapper", {
        translateY: "-150%",
      })
      .to(
        ".bottom",
        {
          translateY: "50%",
        },
        "<"
      )
      .to(".top", {
        rotate: 90,
        translateX: "-90%",
        top:0
      });
  });

  return (
    <section ref={homeRef} id="home">
      <div ref={cursorRef} className="custom_cursor"></div>
      <div className="scroll_progress">
        <div className="point"></div>
        <div className="point"></div>
        <div className="point"></div>
        <div className="point"></div>
        <div className="point"></div>
      </div>
      <div className="section_wrapper">
        <div className="landing_page_heading">
          <div className="general_wrapper">
            <p>
              WE KNOW, ROUTINE IS BORING.
              <br />
              THAT’S WHY WE ALL NEED
              <br />A BIT OF MARVEL.
            </p>
          </div>
        </div>
        <div ref={scrollWindowRef} className="scroll_wrapper">
          <div ref={jawImgRef} className="jaw_img_wrapper">
            <img src={jaw} alt="jaw_img" />
          </div>
          <div ref={jawTextRef} className="jaw_text_wrapper">
            <p>
              NOW YOU CAN GO AROUND <br /> SCREAMING AT PEOPLE
            </p>
          </div>
          <div ref={toothpasteImgRef} className="toothpaste_display_wrapper">
            <div className="general_wrapper">
              <div className="toothpaste_img_wrapper">
                <div className="toothpaste side_product">
                  <img src={tp1} alt="toothpaste_img" />
                </div>
                <div className="toothpaste side_product">
                  <img src={tp2} alt="toothpaste_img" />
                </div>
                <div className="toothpaste main_product">
                  <img src={tpTop3} alt="toothpaste_img" className="top" />
                  <img
                    src={tpBottom3}
                    alt="toothpaste_img"
                    className="bottom"
                  />
                </div>
                <div className="toothpaste side_product">
                  <img src={tp4} alt="toothpaste_img" />
                </div>
                <div className="toothpaste side_product">
                  <img src={tp5} alt="toothpaste_img" />
                </div>
              </div>
            </div>
          </div>
          <div className="toothpaste_text_wrapper">
            <p>
              OR YOU CAN TRY <br />
              OUR INFINITE, COLORFUL, <br />
              MARVELOUS RANGE OF TOOTHPASTE
            </p>
          </div>
        
        </div>
      </div>
    </section>
  );
};

export default Home;
