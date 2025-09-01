import React, { useRef, useEffect, useState, useLayoutEffect } from "react";
import centerImg from "../assets/section2/center.png";
import bottomImg from "../assets/section2/bottom.png";
import deskImg from "../assets/section2/desk.png";
import tableTopImg from "../assets/section2/table-top.png";
import monitorImg from "../assets/section2/monitor.png";
import letterInnerImg from "../assets/section2/letter-inner.png";
import letterOuterImg from "../assets/section2/letter-outer.png";
import image1 from "../assets/section2/image1.png";
import image1mobile from "../assets/section2/image1mobile.png";
import image2 from "../assets/section2/image2.png";
import image3 from "../assets/section2/image3.png";
import image4 from "../assets/section2/image4.png";
import image4mobile from "../assets/section2/image4mobile.png";
import logoImg from "../assets/logo.png";
import { gsap } from "gsap";
import { Observer } from "gsap/Observer";
import Header from "../components/header";

interface MyComponentProps {
  className?: string;
  onComplete?: () => void;
  onBefore?: () => void;
}

let animating = false;

const Section2: React.FC<MyComponentProps> = ({
  className,
  onComplete,
  onBefore,
}) => {
  const [index, setIndex] = useState(0);
  const flashRef = useRef(null);
  const logoRef = useRef(null);
  const monitorRef = useRef(null);
  const tableTopImgRef = useRef(null);
  const sideRef = useRef(null);
  const sideMobileRef = useRef(null);
  const letterRef = useRef(null);
  const letterInnerRef = useRef(null);
  const monitorTextRef_1 = useRef(null);
  const monitorTextRef_2 = useRef(null);
  const monitorTextRef_3 = useRef(null);
  const monitorTextRef_4 = useRef(null);
  const monitorTextRef_5 = useRef(null);
  const image1Ref = useRef(null);
  const image2Ref = useRef(null);
  const image3Ref = useRef(null);
  const image4Ref = useRef(null);
  const sideItem_1 = useRef(null);
  const sideItem_2 = useRef(null);
  const sideItem_3 = useRef(null);
  const sideItem_4 = useRef(null);
  const sideItem_5 = useRef(null);
  const sideItem_6 = useRef(null);
  const sideItem_7 = useRef(null);
  const sideItem_8 = useRef(null);
  const sideItem_9 = useRef(null);
  const sideItem_mobile_1 = useRef(null);
  const sideItem_mobile_2 = useRef(null);
  const sideItem_mobile_3 = useRef(null);
  const wholeRef = useRef(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (className?.indexOf("hidden ") !== -1) {
      return;
    }
    const timeline1 = gsap.timeline();
    // timeline1.to(flashRef.current, { y: "-100vh", duration: 2 });
    timeline1.then(() => {
      setIndex(1);
    });

    return () => {
      timeline1.kill();
    };
  }, []);

  const timeline1 = gsap.timeline({ paused: true });
  timeline1.to(flashRef.current, { y: "-200vh", duration: 2 });
  timeline1.to(monitorRef.current, { opacity: 1, duration: 2 }, "<");
  timeline1.to(letterRef.current, { opacity: 1, y: 0, duration: 1.5 }, "<");
  timeline1.to(letterInnerRef.current, { scaleY: 1, duration: 1.5 }, "<");
  timeline1.to(sideRef.current, { opacity: 1, x: 0, duration: 1.5 }, "<");
  timeline1.to(monitorTextRef_1.current, { y: 0, duration: 1.5 }, "<");

  // Timeline 1 reverse
  const timeline1Reverse = gsap.timeline({ paused: true });
  timeline1Reverse.to(letterRef.current, {
    opacity: 0,
    y: "100vh",
    duration: 1.5,
  });
  timeline1Reverse.to(
    letterInnerRef.current,
    { scaleY: 0.3, duration: 1.5 },
    "<"
  );
  timeline1Reverse.to(
    sideRef.current,
    { opacity: 0, x: "50vw", duration: 1.5 },
    "<"
  );
  timeline1Reverse.to(
    monitorTextRef_1.current,
    { y: "50vh", duration: 1.5 },
    "<"
  );
  timeline1Reverse.to(monitorRef.current, { opacity: 0, duration: 2 }, "<");
  timeline1Reverse.to(flashRef.current, { y: "0vh", duration: 2 }, "<");

  // Timeline 2
  const timeline2 = gsap.timeline({
    paused: true,
  });
  timeline2.to(letterRef.current, {
    opacity: 0,
    y: "-10vh",
    duration: 1.5,
  });
  // timeline2.to(tableTopImgRef.current, {})
  timeline2.to(monitorTextRef_1.current, { y: "-50vh", duration: 1.5 }, "<");
  timeline2.to(monitorTextRef_2.current, { y: 0, duration: 1.5 }, "<");
  timeline2.to(image1Ref.current, { opacity: 1, duration: 1.5 }, "<");
  timeline2.to(sideItem_3.current, { color: "white", duration: 1.5 }, "<");
  timeline2.to(sideItem_6.current, { color: "white", duration: 1.5 }, "<");
  timeline2.to(sideItem_9.current, { color: "white", duration: 1.5 }, "<");
  timeline2.to(sideMobileRef.current, { y: 0, duration: 1.5 }, "<");

  // Timeline 2 reverse
  const timeline2Reverse = gsap.timeline({
    paused: true,
  });
  timeline2Reverse.to(letterRef.current, {
    opacity: 1,
    y: "0vh",
    duration: 1.5,
  });
  timeline2Reverse.to(
    monitorTextRef_1.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline2Reverse.to(
    monitorTextRef_2.current,
    { y: "50vh", duration: 1.5 },
    "<"
  );
  timeline2Reverse.to(image1Ref.current, { opacity: 0, duration: 1.5 }, "<");
  timeline2Reverse.to(
    sideItem_3.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline2Reverse.to(
    sideItem_6.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline2Reverse.to(
    sideItem_9.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline2Reverse
    .to(sideMobileRef.current, { y: "50vh", duration: 1.5 }, "<")
    .then(() => {
      setIndex(1);
    });

  // Timeline 3
  const timeline3 = gsap.timeline({
    paused: true,
  });
  timeline3.to(image1Ref.current, { opacity: 0, duration: 1.5 });
  timeline3.to(monitorTextRef_2.current, { y: "-50vh", duration: 1.5 }, "<");
  timeline3.to(monitorTextRef_3.current, { y: 0, duration: 1.5 }, "<");
  timeline3.to(image2Ref.current, { opacity: 1, duration: 1.5 }, "<");
  timeline3.to(sideItem_2.current, { color: "white", duration: 1.5 }, "<");
  timeline3.to(sideItem_5.current, { color: "white", duration: 1.5 }, "<");
  timeline3.to(sideItem_8.current, { color: "white", duration: 1.5 }, "<");
  timeline3.to(sideItem_mobile_1.current, { y: "-20vh", duration: 1.5 }, "<");
  timeline3.to(sideItem_mobile_2.current, { y: 0, duration: 1.5 }, "<");

  // Timeline 3 reverse
  const timeline3Reverse = gsap.timeline({
    paused: true,
  });
  timeline3Reverse.to(image1Ref.current, { opacity: 1, duration: 1.5 });
  timeline3Reverse.to(
    monitorTextRef_2.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline3Reverse.to(
    monitorTextRef_3.current,
    { y: "100vh", duration: 1.5 },
    "<"
  );
  timeline3Reverse.to(image2Ref.current, { opacity: 0, duration: 1.5 }, "<");
  timeline3Reverse.to(
    sideItem_2.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline3Reverse.to(
    sideItem_5.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline3Reverse.to(
    sideItem_8.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline3Reverse.to(
    sideItem_mobile_1.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline3Reverse.to(
    sideItem_mobile_2.current,
    { y: "20vh", duration: 1.5 },
    "<"
  );

  // Timeline 4
  const timeline4 = gsap.timeline({
    paused: true,
  });
  timeline4.to(image1Ref.current, { opacity: 0, duration: 1.5 });
  timeline4.to(monitorTextRef_2.current, { y: "-50vh", duration: 1.5 }, "<");
  timeline4.to(monitorTextRef_3.current, { y: 0, duration: 1.5 }, "<");
  timeline4.to(image2Ref.current, { opacity: 1, duration: 1.5 }, "<");
  timeline4.to(sideItem_2.current, { color: "white", duration: 1.5 }, "<");
  timeline4.to(sideItem_5.current, { color: "white", duration: 1.5 }, "<");
  timeline4.to(sideItem_8.current, { color: "white", duration: 1.5 }, "<");
  timeline4.to(sideItem_mobile_1.current, { y: "-20vh", duration: 1.5 }, "<");
  timeline4.to(sideItem_mobile_2.current, { y: 0, duration: 1.5 }, "<");

  // Timeline 4 reverse
  const timeline4Reverse = gsap.timeline({
    paused: true,
  });
  timeline4Reverse.to(image1Ref.current, { opacity: 1, duration: 1.5 });
  timeline4Reverse.to(
    monitorTextRef_2.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline4Reverse.to(
    monitorTextRef_3.current,
    { y: "100vh", duration: 1.5 },
    "<"
  );
  timeline4Reverse.to(image2Ref.current, { opacity: 0, duration: 1.5 }, "<");
  timeline4Reverse.to(
    sideItem_2.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline4Reverse.to(
    sideItem_5.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline4Reverse.to(
    sideItem_8.current,
    { color: "gray", duration: 1.5 },
    "<"
  );

  timeline4Reverse.to(
    sideItem_mobile_1.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline4Reverse
    .to(sideItem_mobile_2.current, { y: "20vh", duration: 1.5 }, "<")
    .then(() => {
      setIndex(3);
    });

  // Timeline 5
  const timeline5 = gsap.timeline({
    paused: true,
  });
  timeline5.to(image2Ref.current, { opacity: 0, duration: 1.5 });
  timeline5.to(monitorTextRef_3.current, { y: "-50vh", duration: 1.5 }, "<");
  timeline5.to(monitorTextRef_4.current, { y: 0, duration: 1.5 }, "<");
  timeline5.to(image3Ref.current, { opacity: 1, duration: 1.5 }, "<");
  timeline5.to(sideItem_1.current, { color: "white", duration: 1.5 }, "<");
  timeline5.to(sideItem_4.current, { color: "white", duration: 1.5 }, "<");
  timeline5.to(sideItem_7.current, { color: "white", duration: 1.5 }, "<");
  timeline5.to(sideItem_mobile_2.current, { y: "-20vh", duration: 1.5 }, "<");
  timeline5.to(sideItem_mobile_3.current, { y: 0, duration: 1.5 }, "<");

  // Timeline 5 reverse
  const timeline5Reverse = gsap.timeline({
    paused: true,
  });
  timeline5Reverse.to(image2Ref.current, { opacity: 1, duration: 1.5 });
  timeline5Reverse.to(
    monitorTextRef_3.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline5Reverse.to(
    monitorTextRef_4.current,
    { y: "100vh", duration: 1.5 },
    "<"
  );
  timeline5Reverse.to(image3Ref.current, { opacity: 0, duration: 1.5 }, "<");
  timeline5Reverse.to(
    sideItem_1.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline5Reverse.to(
    sideItem_4.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline5Reverse.to(
    sideItem_7.current,
    { color: "gray", duration: 1.5 },
    "<"
  );
  timeline5Reverse.to(sideItem_mobile_3.current, { y: '20vh', duration: 1.5 }, "<");
  timeline5Reverse.to(
    sideItem_mobile_2.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );

  const timeline6 = gsap.timeline({
    paused: true,
  });
  timeline6.to(image3Ref.current, { opacity: 0, duration: 1.5 });
  timeline6.to(monitorTextRef_4.current, { y: "-50vh", duration: 1.5 }, "<");
  timeline6.to(monitorTextRef_5.current, { y: 0, duration: 1.5 }, "<");
  timeline6.to(image4Ref.current, { opacity: 1, duration: 1.5 }, "<");

  // Timeline 6 reverse
  const timeline6Reverse = gsap.timeline({
    paused: true,
  });
  timeline6Reverse.to(image3Ref.current, { opacity: 1, duration: 1.5 });
  timeline6Reverse.to(
    monitorTextRef_4.current,
    { y: "0vh", duration: 1.5 },
    "<"
  );
  timeline6Reverse.to(
    monitorTextRef_5.current,
    { y: "100vh", duration: 1.5 },
    "<"
  );
  timeline6Reverse.to(image4Ref.current, { opacity: 0, duration: 1.5 }, "<");

  // Timeline 7
  const timeline7 = gsap.timeline({
    paused: true,
  });
  timeline7.to(image4Ref.current, { x: "-100vw", duration: 1.5 });
  timeline7.to(sideRef.current, { x: "80vw", duration: 1.5 }, "<");
  timeline7.to(sideMobileRef.current, { x: "100vw", duration: 1.5 }, "<");
  timeline7.to(monitorRef.current, { y: "80vh", duration: 1.5 }, "<");
  timeline7.to(logoRef.current, { opacity: 1, duration: 1, delay: 1 }, "<");
  timeline7.to(logoRef.current, {
    rotate: 45,
    scale: 50,
    opacity: 0,
    duration: 1,
  });
  timeline7.to(wholeRef.current, { opacity: 0, duration: 1 }, "<");

  // Timeline 7 reverse
  const timeline7Reverse = gsap.timeline({
    paused: true,
  });
  timeline7Reverse.to(logoRef.current, {
    rotate: 0,
    scale: 1,
    opacity: 1,
    duration: 1,
  });
  timeline7Reverse.to(wholeRef.current, { opacity: 1, duration: 1 }, "<");
  timeline7Reverse.to(image4Ref.current, { x: "0vw", duration: 1.5 });
  timeline7Reverse.to(sideRef.current, { x: "0vw", duration: 1.5 }, "<");
  timeline7Reverse.to(
    sideMobileRef.current,
    { x: "0vw", duration: 1.5 },
    "<"
  );
  timeline7Reverse.to(monitorRef.current, { y: "0vh", duration: 1.5 }, "<");
  timeline7Reverse.to(
    logoRef.current,
    { opacity: 0, duration: 1, delay: 1 },
    "<"
  );

  // const isActive = () => {
  //   return loading && timeline1.isActive() && timeline1Reverse.isActive() && timeline2.isActive() && timeline2Reverse.isActive() && timeline3.isActive() && timeline3Reverse.isActive() && timeline4.isActive() && timeline4Reverse.isActive() && timeline5.isActive() && timeline5Reverse.isActive() && timeline6.isActive() && timeline6Reverse.isActive() && timeline7.isActive() && timeline7Reverse.isActive();
  // }

  useLayoutEffect(() => {
    if (className?.indexOf("hidden ") !== -1) {
      return;
    }

    const observer = Observer.create({
      type: "wheel, touch, pointer",
      wheelSpeed: -1,
      tolerance: 50,
      preventDefault: true,
      target: wholeRef.current,
      onUp: (self) => {
        console.log("down", loading, index)
        if (loading) {
          return;
        }
        // index+=1;
        if (index === 1) {
          setLoading(true);
          timeline1.play().then(() => {
            setIndex(2);
            setLoading(false);
          });
        }
        if (index === 2) {
          setLoading(true);
          timeline2.play().then(() => {
            setIndex(3);
            setLoading(false);
          });
        } else if (index === 3) {
          setLoading(true);
          timeline3.play().then(() => {
            setIndex(4);
            setLoading(false);
          });
        } else if (index === 4) {
          setLoading(true);
          timeline4.play().then(() => {
            setIndex(5);
            setLoading(false);
          });
        } else if (index === 5) {
          setLoading(true);
          timeline5.play().then(() => {
            setIndex(6);
            setLoading(false);
          });
        } else if (index === 6) {
          setLoading(true);
          timeline6.play().then(() => {
            setIndex(7);
            setLoading(false);
          });
        } else if (index === 7) {
          setLoading(true);
          timeline7.play().then(() => {
            setIndex(8);
            setLoading(false);
            onComplete && onComplete();
          });
        } else if (index === 8) {
          onComplete && onComplete();
        }
      },
      onDown: (self) => {
        console.log("down", loading, index)
        if (loading) {
          return;
        }
        setLoading(true);
        if (index === 8) {
          timeline7Reverse.play().then(() => {
            setLoading(false);
            setIndex(7);
          });
        } else if (index === 7) {
          setLoading(true);
          timeline6Reverse.play().then(() => {
            setLoading(false);
            setIndex(6);
          });
        } else if (index === 6) {
          setLoading(true);
          timeline5Reverse.play().then(() => {
            setLoading(false);
            setIndex(5);
          });
        } else if (index === 5) {
          setLoading(true);
          timeline4Reverse.play().then(() => {
            setLoading(false);
            setIndex(4);
          });
        } else if (index === 4) {
          setLoading(true);
          timeline3Reverse.play().then(() => {
            setLoading(false);
            setIndex(3);
          });
        } else if (index === 3) {
          setLoading(true);
          timeline2Reverse.play().then(() => {
            setLoading(false);
            setIndex(2);
          });
        } else if (index === 2) {
          setLoading(true);
          timeline1Reverse.play().then(() => {
            setLoading(false);
            setIndex(1);
          });
        } else if (index <= 1) {
          onBefore && onBefore();
        }
      },
    });

    return () => {
      observer.kill();
      // timeline1.kill();
      // timeline1Reverse.kill();
      // timeline2.kill();
      // timeline2Reverse.kill();
      // timeline3.kill();
      // timeline3Reverse.kill();
      // timeline4.kill();
      // timeline4Reverse.kill();
      // timeline5.kill();
      // timeline5Reverse.kill();
      // timeline6.kill();
      // timeline6Reverse.kill();
      // timeline7.kill();
      // timeline7Reverse.kill();
    };
  }, [loading, index]);

  return (
    <div className={className} ref={wholeRef} tabIndex={0}>
      <div
        className="fixed top-0 left-0 w-screen h-screen overflow-hidden"
        ref={wholeRef}
      >
        <div>
          <div className="fixed w-screen h-full">
            <img src={centerImg} className="absolute w-full h-full" />
            <img
              src={bottomImg}
              className="absolute bottom-0 w-full h-[60vh] md:h-auto"
            />
            <img
              src={deskImg}
              className="absolute bottom-0 w-full h-[10vh] md:h-auto"
            />
          </div>
        </div>
        <Header />
        <div
          className="relative z-[999] w-full overflow-hidden  md:h-full  flex flex-col px-8 md:px-48 pb-8 md:pt-24 md:pb-12 "
          ref={flashRef}
        >
          <div className="text-[1.5rem] md:text-5xl text-white text-center">
            Activate your
            <span className="text-[#BAFFF7] font-bold mx-4 block lg:inline">
              Workplace Intelligence
            </span>
          </div>
          <div className="mb-8">
            <div className="text-base md:text-3xl md:leading-10 text-white text-center my-8 md:my-12">
              <span>The Smart Fellowship </span>
              is a role play & workplace simulation based program where you are in the center of all the action! You will find yourself immersed in realistic workplace situations and learn how to navigate them before entering the real world of work.
            </div>
            <div className="text-base md:text-3xl md:leading-10 text-white text-center">
              We train you to apply 9 soft skills which are ‘must haves’ for entry-level candidates, empowering you to do what A.I cannot - at least for the next 15 years
            </div>
          </div>
          {/*<div className="text-[1.2rem] md:text-[1.8rem] text-white font-bold text-center">*/}
          {/*  48 hours | 6 weeks | Weekends only*/}
          {/*</div>*/}
          <div className="flex mt-4 justify-around md:mx-[10%]">
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10 md:w-24 md:h-24"
                xmlns="http://www.w3.org/2000/svg"
                width="137"
                height="137"
                viewBox="0 0 137 137"
                fill="none"
              >
                <path
                  d="M73.4729 128.373C70.9893 128.586 68.462 128.645 65.9717 128.55C63.7632 128.465 61.9039 130.186 61.8191 132.395C61.7343 134.603 63.4556 136.462 65.6641 136.547C66.5379 136.581 67.4244 136.598 68.2987 136.598C70.2449 136.598 72.2152 136.514 74.1551 136.348C76.3572 136.159 77.9894 134.221 77.8011 132.019V132.019C77.613 129.817 75.6753 128.185 73.4729 128.373Z"
                  fill="white"
                />
                <path
                  d="M44.147 123.564C42.1215 122.68 39.7625 123.605 38.8781 125.63V125.63C37.9937 127.656 38.9186 130.015 40.9439 130.899C43.5315 132.029 46.2186 133.007 48.9308 133.807C51.0508 134.432 53.2758 133.219 53.9009 131.1V131.099C54.5258 128.979 53.3137 126.754 51.1938 126.129H51.1935C48.8006 125.424 46.4297 124.561 44.147 123.564Z"
                  fill="white"
                />
                <path
                  d="M126.616 52.9399C127.177 55.0777 129.364 56.3562 131.502 55.7954H131.503C133.64 55.2346 134.919 53.0469 134.358 50.9091C133.641 48.175 132.744 45.4606 131.694 42.8407V42.8405C130.871 40.7891 128.541 39.7932 126.49 40.6157H126.49C124.438 41.4382 123.442 43.7681 124.265 45.8195C125.192 48.1312 125.983 50.5268 126.616 52.9399Z"
                  fill="white"
                />
                <path
                  d="M136.596 67.7162C136.577 65.5061 134.77 63.7298 132.56 63.7487H132.56C130.349 63.7677 128.573 65.5744 128.592 67.7845C128.593 67.9561 128.594 68.1276 128.594 68.2986C128.594 70.6227 128.459 72.9707 128.192 75.2771C127.937 77.4726 129.511 79.4586 131.707 79.7128L132.045 79.7521C134.054 79.9847 135.87 78.5451 136.103 76.5367C136.434 73.6788 136.612 70.8044 136.597 67.9273C136.597 67.8571 136.596 67.7867 136.596 67.7162Z"
                  fill="white"
                />
                <path
                  d="M124.64 89.8213C123.751 92.152 122.706 94.4486 121.534 96.6464V96.6467C120.495 98.597 121.233 101.021 123.184 102.06L123.184 102.061C125.134 103.1 127.558 102.362 128.598 100.411V100.411C129.926 97.9193 131.11 95.3159 132.118 92.6736C132.906 90.6086 131.87 88.2961 129.805 87.5085H129.805C127.739 86.7207 125.427 87.7561 124.64 89.8213Z"
                  fill="white"
                />
                <path
                  d="M112.9 108.875C112.264 109.573 111.603 110.265 110.934 110.934C109.836 112.032 108.685 113.098 107.513 114.104C105.835 115.544 105.643 118.07 107.082 119.747C108.521 121.425 111.047 121.617 112.725 120.178C114.051 119.04 115.352 117.834 116.593 116.593C117.349 115.838 118.096 115.055 118.815 114.266C120.304 112.633 120.187 110.102 118.553 108.613C116.92 107.124 114.389 107.242 112.9 108.875Z"
                  fill="white"
                />
                <path
                  d="M95.0311 122.364C92.7994 123.468 90.4735 124.442 88.1177 125.259C86.0298 125.984 84.9244 128.264 85.6493 130.352V130.352C86.3739 132.44 88.6542 133.546 90.7421 132.821C93.4122 131.894 96.0492 130.79 98.5792 129.538C100.56 128.558 101.372 126.158 100.392 124.177C99.4126 122.196 97.0123 121.384 95.0311 122.364Z"
                  fill="white"
                />
                <path
                  d="M50.9101 77.1067H38.0756C35.9366 77.1067 34.7907 75.9994 34.7907 73.4019C34.7907 72.3703 34.9435 71.3391 36.2803 69.9256L49.1915 56.098C50.4517 54.7231 52.018 54.5703 52.8963 54.5703C54.9211 54.5703 55.9522 55.4487 55.9522 57.4734V73.0963H59.3138V77.1067H55.9522V81.6142H50.9101V77.1067ZM50.9101 60.4146C50.9101 60.2999 50.8721 60.2618 50.7573 60.2618C50.6426 60.2618 50.6045 60.2999 50.2989 60.6436L40.0623 71.9884C39.8709 72.1794 39.6038 72.4469 39.6038 72.6378C39.6038 72.7906 39.68 73.0963 40.2913 73.0963H50.9101V60.4146Z"
                  fill="white"
                />
                <path
                  d="M74.5524 54.876C79.5179 54.876 82.5357 55.7543 82.5357 62.248C82.5357 64.9221 81.6569 67.4429 78.8685 67.9394V68.0923C82.5357 68.7035 83.147 71.1101 83.147 74.5478C83.147 79.5133 80.8166 81.6142 75.8512 81.6142H68.899C63.9336 81.6142 61.6032 79.5133 61.6032 74.5478C61.6032 71.1101 62.2145 68.7035 65.8817 68.0923V67.9394C63.2842 67.5957 62.2145 64.9221 62.2145 62.248C62.2145 55.7543 65.1938 54.876 70.1597 54.876H74.5524ZM74.5905 77.6033C77.1118 77.6033 77.9521 76.4193 77.9521 73.7456C77.9521 71.0715 76.7295 70.0784 74.4377 70.0784H70.3125C68.0207 70.0784 66.7981 71.0715 66.7981 73.7456C66.7981 76.4193 67.6384 77.6033 70.1597 77.6033H74.5905ZM74.2087 66.068C76.4625 66.068 77.3408 65.1892 77.3408 62.5155C77.3408 59.8414 76.4625 58.8869 73.7883 58.8869H70.9238C68.2497 58.8869 67.4094 59.8414 67.4094 62.5155C67.4094 65.1892 68.2497 66.068 70.5415 66.068H74.2087Z"
                  fill="white"
                />
                <path
                  d="M86.43 54.876H90.8989V61.3696H96.9722C101.556 61.3696 104.841 62.9354 104.841 68.2832V81.6142H100.372V69.4672C100.372 66.4117 99.1878 64.8074 96.1319 64.8074H90.8989V81.6142H86.43V54.876Z"
                  fill="white"
                />
                <path
                  d="M113.764 0C111.554 0 109.762 1.79178 109.762 4.00189V14.0501C97.9117 4.95968 83.4849 0.0330814 68.299 0.0330814C50.0557 0.0330814 32.9044 7.13724 20.0044 20.0375C7.10443 32.9372 0 50.0887 0 68.332C0 86.5753 7.10417 103.727 20.0044 116.627C22.0072 118.629 24.1482 120.522 26.3682 122.253C28.1115 123.612 30.626 123.3 31.9848 121.557C33.3435 119.814 33.0322 117.299 31.289 115.941C29.3275 114.412 27.4349 112.738 25.6639 110.967C14.2756 99.5788 8.00379 84.4372 8.00379 68.332C8.00379 52.2268 14.2756 37.0853 25.6639 25.6969C37.0522 14.3086 52.1938 8.03686 68.299 8.03686C80.8186 8.03686 92.7544 11.8283 102.799 18.8652H94.8991C92.689 18.8652 90.8972 20.657 90.8972 22.8671C90.8972 25.0772 92.689 26.869 94.8991 26.869H113.764C115.974 26.869 117.766 25.0772 117.766 22.8671V4.00189C117.766 1.79178 115.974 0 113.764 0Z"
                  fill="white"
                />
              </svg>
              <div className="text-center text-base mt-4 md:text-xl font-bold">
                48 Hours
              </div>
            </div>
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10 md:w-24 md:h-24"
                xmlns="http://www.w3.org/2000/svg"
                width="110"
                height="117"
                viewBox="0 0 110 117"
                fill="none"
              >
                <path
                  d="M101.821 9.81598H96.5265V4.90799C96.5265 2.20143 94.3138 0 91.5935 0C88.8731 0 86.6604 2.20143 86.6604 4.90799V9.81598H71.6133V4.90799C71.6133 2.20143 69.4006 0 66.6802 0C63.9599 0 61.7543 2.20143 61.7543 4.90799V9.81598H46.7072V4.90799C46.7072 2.20143 44.4945 0 41.7741 0C39.0537 0 36.8411 2.20143 36.8411 4.90799V9.81598H21.7939V4.90799C21.7939 2.20143 19.5836 0 16.868 0C14.1523 0 11.9349 2.20143 11.9349 4.90799V9.81598H7.98659C3.85643 9.81598 0.496094 13.8429 0.496094 18.7932V107.555C0.496094 112.506 3.85643 116.533 7.98659 116.533H101.821C105.951 116.533 109.311 112.506 109.311 107.555V18.7932C109.311 13.8429 105.951 9.81599 101.821 9.81598ZM90.434 4.90799C90.434 4.28304 90.9653 3.75676 91.5911 3.75676C92.2169 3.75676 92.7482 4.28539 92.7482 4.90799V18.4807C92.7482 19.1057 92.2169 19.632 91.5911 19.632C90.9653 19.632 90.434 19.1033 90.434 18.4807V4.90799ZM65.5255 4.90799C65.5255 4.28304 66.0521 3.75676 66.6779 3.75676C67.3037 3.75676 67.835 4.27364 67.835 4.90799V18.4807C67.835 19.1151 67.3155 19.632 66.6779 19.632C66.0403 19.632 65.5255 19.1033 65.5255 18.4807V4.90799ZM40.6123 4.90799C40.6123 4.28304 41.1436 3.75676 41.7694 3.75676C42.3952 3.75676 42.9265 4.28539 42.9265 4.90799V18.4807C42.9265 19.1057 42.3952 19.632 41.7694 19.632C41.1436 19.632 40.6123 19.1033 40.6123 18.4807V4.90799ZM15.7038 4.90799C15.7038 4.28304 16.2351 3.75676 16.8609 3.75676C17.4867 3.75676 18.0133 4.28539 18.0133 4.90799V18.4807C18.0133 19.1057 17.4867 19.632 16.8609 19.632C16.2351 19.632 15.7038 19.1033 15.7038 18.4807V4.90799ZM105.538 107.555C105.538 110.386 103.838 112.776 101.823 112.776H7.98185C5.96754 112.776 4.26731 110.384 4.26731 107.555V106C5.86836 107.478 7.86378 108.356 10.0245 108.356H86.4738C94.4295 108.356 101.448 103.263 105.538 95.5543L105.538 107.555ZM92.3349 87.3736C96.1038 87.8387 99.9175 86.3821 103.538 83.0529C104.26 82.388 104.921 81.6949 105.517 81.016C105.302 87.249 103.287 93.0709 99.7853 97.5138C97.1358 100.873 93.877 103.122 90.3561 104.078C91.44 102.149 92.2145 99.7716 92.616 97.0439C93.093 93.8087 92.9796 90.3926 92.3349 87.3736ZM105.538 74.6231C104.293 76.7024 97.9694 86.4197 90.3277 82.9284C89.624 82.6065 88.7928 82.7451 88.2331 83.2785C87.6735 83.8118 87.4987 84.6317 87.7915 85.3436C90.2073 91.2337 89.402 101.2 85.1609 104.6H10.0221C6.90268 104.6 4.26495 101.021 4.26495 96.7878V34.7695H105.538V74.6208L105.538 74.6231ZM105.538 31.015H4.26495V18.7932C4.26495 15.9621 5.96519 13.5728 7.9795 13.5728H11.9278V18.4807C11.9278 21.1873 14.1405 23.3887 16.8609 23.3887C19.5813 23.3887 21.7869 21.1873 21.7869 18.4807V13.5728H36.834V18.4807C36.834 21.1873 39.0466 23.3887 41.767 23.3887C44.4874 23.3887 46.7001 21.1873 46.7001 18.4807V13.5728H61.7472V18.4807C61.7472 21.1873 63.9575 23.3887 66.6731 23.3887C69.3888 23.3887 71.6062 21.1873 71.6062 18.4807V13.5728H86.6533V18.4807C86.6533 21.1873 88.866 23.3887 91.5864 23.3887C94.3067 23.3887 96.5194 21.1873 96.5194 18.4807V13.5728H101.814C103.828 13.5728 105.528 15.9645 105.528 18.7932V31.015H105.538ZM31.0077 63.6956C31.0077 54.8739 34.6428 52.536 43.5097 52.536C52.3764 52.536 56.0118 54.8739 56.0118 63.6956V72.5615C56.0118 81.3832 52.3764 83.9414 43.5097 83.9414C34.6428 83.9414 31.0077 81.3832 31.0077 72.5615V63.6956ZM36.8595 72.3409C36.8595 77.6339 38.6772 79.31 43.5097 79.31C48.6525 79.31 50.1596 77.6339 50.1596 72.3409V63.9602C50.1596 58.6672 48.6525 57.1674 43.5097 57.1674C38.6772 57.1674 36.8595 58.6672 36.8595 63.9602V72.3409ZM76.2727 64.7984C82.2578 64.7984 84.3416 67.8418 84.3416 73.7082C84.3416 79.4865 83.1004 83.7209 76.0511 83.7209H68.2929C62.6181 83.7209 60.4456 80.4569 60.4456 75.2079V60.8727C60.4456 55.9766 62.9284 52.8449 68.5587 52.8449H82.79V57.4762H70.6425C67.7606 57.4762 66.2977 58.6231 66.2977 61.4901V64.7984H76.2727ZM66.2977 74.9433C66.2977 77.7222 66.8297 79.0895 70.3322 79.0895H74.1005C77.3811 79.0895 78.3124 77.1928 78.3124 74.0611C78.3124 71.0618 77.4256 69.4296 73.6128 69.4296H66.2977V74.9433Z"
                  fill="white"
                />
              </svg>
              <div className="text-center text-base mt-4 md:text-xl font-bold">
                6 Weeks
              </div>
            </div>
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10 md:w-24 md:h-24"
                xmlns="http://www.w3.org/2000/svg"
                width="133"
                height="133"
                viewBox="0 0 133 133"
                fill="none"
              >
                <path
                  d="M66.3697 132.739C29.7734 132.739 0 102.966 0 66.3696C0 29.7733 29.7734 0 66.3697 0C102.966 0 132.739 29.7733 132.739 66.3696C132.739 102.966 102.966 132.739 66.3697 132.739ZM66.3697 4.85269C32.4492 4.85269 4.8527 32.4491 4.8527 66.3696C4.8527 100.29 32.4492 127.887 66.3697 127.887C100.29 127.887 127.887 100.29 127.887 66.3696C127.887 32.4491 100.29 4.85269 66.3697 4.85269Z"
                  fill="white"
                />
                <path
                  d="M89.2065 87.066C88.8163 87.066 88.2379 86.9745 87.7001 86.5386L64.8526 68.2605C64.2779 67.7958 63.9434 67.1043 63.9434 66.37V29.8308C63.9434 28.493 65.0319 27.4045 66.3697 27.4045C67.7075 27.4045 68.7961 28.493 68.7961 29.8308V65.2065L90.7239 82.7485C91.7651 83.5843 91.9344 85.1129 91.0992 86.1541C90.6361 86.7361 89.9482 87.066 89.2065 87.066Z"
                  fill="white"
                />
              </svg>
              <div className="text-center text-base w-24 mt-4 md:text-xl font-bold">
                Flexible Schedule
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute w-full top-[45%] z-[999] opacity-0"
          ref={logoRef}
        >
          <img src={logoImg} className="w-16 md:w-32 mx-auto" />
        </div>
        <div className="absolute bottom-0 w-full h-auto flex flex-col px-8 md:px-48 py-24 z-[999]">
          <div
            className="absolute w-[50vw] md:w-[15vw] bottom-[55vh] md:bottom-[40vh] left-[25%] md:left-[15%] opacity-0 translate-y-10"
            ref={letterRef}
          >
            <img
              src={letterInnerImg}
              className="scale-y-[.3]"
              ref={letterInnerRef}
            />
            <img src={letterOuterImg} className="absolute bottom-0" />
          </div>
          <div
            className="absolute w-[50vw] md:w-[50vw] bottom-[58vh] left-[20vw] md:bottom-[7vh] lg:bottom-[8vh] xl:bottom-[11vh] 2xl:bottom-[15vh]  md:left-[5vw] opacity-0 "
            ref={image1Ref}
          >
            <img src={image1} className="hidden md:block" alt="" />
            <img src={image1mobile} className="block md:hidden" alt="" />
          </div>
          <div
            className="absolute w-[80vw] md:w-[60vw] bottom-[60vh] md:bottom-[35vh] left-[10vw] md:left-[15%] opacity-0"
            ref={image2Ref}
          >
            <img src={image2} className="" />
          </div>
          <div
            className="absolute w-[80vw] md:w-[40vw] bottom-[60vh] md:bottom-[55vh] left-[10vw] md:left-[10vw] opacity-0"
            ref={image3Ref}
          >
            <img src={image3} className="" />
          </div>
          <div
            className="absolute w-[60vw] left-[20vw] md:w-[50vw] bottom-[50vh] md:bottom-[40vh] xl:bottom:[40vh] 2xl:bottom-[40vh] left-[10vw] md:left-[15vw] opacity-0 "
            ref={image4Ref}
          >
            <img src={image4} className="hidden md:block w-[60%] h-[60%]" />
            <img
              src={image4mobile}
              className="block md:hidden"
              alt="w-[75%] h-[75%]"
            />
          </div>

          <div
            className="absolute w-[90vw] md:w-[35vw] bottom-[20vh] md:bottom-0 right-[5%] md:right-[20%] opacity-0"
            ref={monitorRef}
          >
            <img
              src={tableTopImg}
              className="opacity-0 lg:opacity-100 absolute bottom-3 left-[-200px] right h-[10vh] md:h-auto z-50 w-40"
            />
            <img src={monitorImg} className="w-full" />
            <div className="absolute top-[15%] w-full h-[60%] p-12 text-[.75rem] md:text-[1rem] text-white text-center flex flex-col justify-center items-center overflow-hidden">
              <span
                className="absolute w-[80%] translate-y-[50vh]"
                ref={monitorTextRef_1}
              >
                During the program, you and your batchmates roleplay as core
                team members in an imaginary company. You master 9 soft skills
                by using them to tackle 100+ business scenarios, tasks and
                challenges to achieve your company’s goals. Along the way you
                learn mental models, workplace hacks and principles that lead to
                success in the real world of work.
              </span>
              <span
                className="absolute w-[70%] translate-y-[50vh]"
                ref={monitorTextRef_2}
              >
                Through the storyline of this imaginary company you get to
                collaborate with unique personalities. Whether it's resolving
                conflicts, getting work done by tough associates or managing
                multiple stakeholders - you’ll become a pro at the art of people
                management.
              </span>
              <span
                className="absolute w-[70%] translate-y-[50vh]"
                ref={monitorTextRef_3}
              >
                Make a winning pitch, negotiate a tough deal, manage a seemingly
                impossible crisis and save the reputation of your company! The
                new hacks and ways of thinking that you learn from these tasks
                will make you unstoppable in the real world.
              </span>
              <span
                className="absolute w-[70%] translate-y-[50vh]"
                ref={monitorTextRef_4}
              >
                Attend masterclasses with accomplished professionals from the
                real world of work who will share their wisdom. You will also
                have access to 50+ hours of proprietary content derived from the
                experiences of 1000+ successful professionals
              </span>
              <span
                className="absolute w-[70%] translate-y-[50vh]"
                ref={monitorTextRef_5}
              >
                Big boss is always watching! We observe your approach in various
                scenarios to generate your 'Workplace Intelligence Profile'.
                Employers now prefer such unique insights about how candidates
                apply their intelligence to deliver at work, giving you a unique
                edge over candidates with just degrees and certifications to
                show.
              </span>
            </div>
          </div>
          <div
            className="absolute right-[2.5%] hidden bottom-[12vh] w-[15%] h-[70vh] md:flex flex-col justify-between items-center text-center p-4 bg-[rgba(0,0,0,0.3)] rounded-lg opacity-0 translate-x-[50vw]"
            ref={sideRef}
            style={{
              backdropFilter: "blur(8px)", // Apply background blur
              backgroundColor: "transparent", // Set background color to transparent
              border: "2px solid", // Add a solid border
              borderImageSource:
                "linear-gradient(45deg, rgba(0, 230, 147, 0.6), rgba(0, 223, 224, 0.6))", // Add the gradient for smudge effect
              borderImageSlice: 1, // Set the border image slice to 1 to keep the whole border
              borderRadius: "8px", // Optional: If you want rounded corners
              boxShadow:
                "0 0 10px rgba(0, 230, 147, 0.8), 0 0 20px rgba(0, 223, 224, 0.6)", // Add glowing effect
            }}
          >
            <span className="absolute -top-12 text-white font-bold text-2xl w-64">
              SKILLS YOU LEARN
            </span>
            <div className="text-[gray]" ref={sideItem_1}>
              Entrepreneurial Mindset
            </div>
            <div className="text-[gray]" ref={sideItem_2}>
              Storytelling
            </div>
            <div className="text-[gray]" ref={sideItem_3}>
              Negotiation
            </div>
            <div className="text-[gray]" ref={sideItem_4}>
              Emotional Intelligence
            </div>
            <div className="text-[gray]" ref={sideItem_5}>
              First Principles Thinking
            </div>
            <div className="text-[gray]" ref={sideItem_6}>
              Collaboration
            </div>
            <div className="text-[gray]" ref={sideItem_7}>
              Creative Problem Solving
            </div>
            <div className="text-[gray]" ref={sideItem_8}>
              Productivity Management
            </div>
            <div className="text-[gray]" ref={sideItem_9}>
              Sharp Remote Communication
            </div>
          </div>
          <div
            className="absolute top-4 md:hidden w-[95%] right-[2.5%] text-center translate-y-[50vh]"
            ref={sideMobileRef}
          >
            <span className="w-full text-center text-white font-bold text-[1rem] md:text-[1.5rem]">
              SKILLS YOU LEARN
            </span>
            <div className="relative h-[10vh] bg-[rgba(0,0,0,0.3)] text-[0.8rem] md:text-bse flex flex-col overflow-hidden">
              <div
                className="absolute flex w-full justify-between items-center px-4 h-[10vh]"
                ref={sideItem_mobile_1}
              >
                <div className="text-white w-[30%] text-center">
                  Collaboration
                </div>
                <div className="text-white w-[30%] text-center">
                  Storytelling
                </div>
                <div className="text-white w-[30%] text-center">
                  Sharp Remote Communication
                </div>
              </div>
              <div
                className="absolute flex w-full justify-between items-center px-4 h-[10vh] translate-y-[20vh]"
                ref={sideItem_mobile_2}
              >
                <div className="text-white w-[30%] text-center">
                  Creative Problem Solving
                </div>
                <div className="text-white w-[30%] text-center">
                  Negotiation
                </div>
                <div className="text-white w-[30%] text-center">
                  Emotional Intelligence
                </div>
              </div>
              <div
                className="absolute flex w-full justify-between items-center px-4 h-[10vh] translate-y-[20vh]"
                ref={sideItem_mobile_3}
              >
                <div className="text-white w-[30%] text-center">
                  Entrepreneurial Mindset
                </div>
                <div className="text-white w-[30%] text-center">
                  First Principles Thinking
                </div>
                <div className="text-white w-[30%] text-center">
                  Productivity Management
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section2;
