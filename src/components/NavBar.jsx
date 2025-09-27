import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { Link as SLink } from "react-scroll";
import { useMediaQuery } from "react-responsive";
import { navData } from "../constants";

const NavBar = ({ onLogoClick }) => {
  const magnetic = useRef(null);
  const navContainer = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  // Reusable magnetic effect function
  const createMagneticEffect = (element, intensity = 0.4) => {
    let boundingRect = element.getBoundingClientRect();

    const updateBoundingRect = () => {
      boundingRect = element.getBoundingClientRect();
    };
    window.addEventListener("resize", updateBoundingRect);

    const handleMouseMove = (e) => {
      const mousePosX = e.clientX - boundingRect.left;
      const mousePosY = e.clientY - boundingRect.top;

      gsap.to(element, {
        x: (mousePosX - boundingRect.width / 2) * intensity,
        y: (mousePosY - boundingRect.height / 2) * intensity,
        duration: 0.6,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1,0.3)",
      });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", updateBoundingRect);
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  };
  // Navigation links hover animation function
  const createNavLinksHoverEffect = () => {
    // const navLinksContainer = document.querySelector(".nav-links-container");
    const navLinksContainer = navContainer.current;
    const navLinks = gsap.utils.toArray(".nav-links a");
    const socialLinks = gsap.utils.toArray(".social-links-wrapper a");
    const navImageContainer = document.querySelector(
      ".nav-image-container img"
    );
    const cleanupFunctions = [];

    // Default image - set to nav-home.webp
    const defaultImage = "/images/nav-home.webp";

    // Navigation links hover animation
    if (navLinksContainer) {
      const handleNavContainerEnter = () => {
        gsap.to(navLinks, {
          opacity: 0.3,
          duration: 0.3,
          ease: "power2.inOut",
        });
      };

      const handleNavContainerLeave = () => {
        gsap.to(navLinks, {
          opacity: 1,
          duration: 0.3,
          ease: "power2.inOut",
        });

        // Smooth transition back to default image
        if (navImageContainer) {
          gsap.to(navImageContainer, {
            opacity: 0,
            scale: 0.95,
            duration: 0.5,
            ease: "power2.inOut",
            onComplete: () => {
              navImageContainer.src = defaultImage;

              gsap.to(navImageContainer, {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.5)",
              });
            },
          });
        }
      };

      // Individual link hover effects
      navLinks.forEach((link) => {
        const handleLinkEnter = () => {
          gsap.to(link, {
            opacity: 1,
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });

          gsap.to(navImageContainer, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });

          // Get the data-nav-index from the Link element (parent of the <a> tag)
          const linkElement = link.closest("[data-nav-index]");
          const navIndex = linkElement
            ? parseInt(linkElement.getAttribute("data-nav-index"))
            : null;

          // Change image with smooth animation
          if (
            navImageContainer &&
            navIndex !== null &&
            navData[navIndex]?.img
          ) {
            // Create smooth transition animation
            gsap.to(navImageContainer, {
              opacity: 0,
              scale: 0.9,
              duration: 0.4,
              ease: "power2.inOut",
              onComplete: () => {
                // Change image source when fully faded out
                navImageContainer.src = navData[navIndex].img;

                // Animate back in with new image
                gsap.to(navImageContainer, {
                  opacity: 1,
                  scale: 1.05,
                  rotation: 0,
                  duration: 0.5,
                  ease: "back.out(1.7)",
                });
              },
            });
          }
        };

        const handleLinkLeave = () => {
          gsap.to(link, {
            opacity: 0.3,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });

          // Smooth scale down animation for image
          gsap.to(navImageContainer, {
            scale: 1,
            duration: 0.4,
            ease: "back.out(1.2)",
          });
        };

        link.addEventListener("mouseenter", handleLinkEnter);
        link.addEventListener("mouseleave", handleLinkLeave);

        cleanupFunctions.push(() => {
          link.removeEventListener("mouseenter", handleLinkEnter);
          link.removeEventListener("mouseleave", handleLinkLeave);
        });
      });

      navLinksContainer.addEventListener("mouseenter", handleNavContainerEnter);
      navLinksContainer.addEventListener("mouseleave", handleNavContainerLeave);

      cleanupFunctions.push(() => {
        navLinksContainer.removeEventListener(
          "mouseenter",
          handleNavContainerEnter
        );
        navLinksContainer.removeEventListener(
          "mouseleave",
          handleNavContainerLeave
        );
      });
    }

    // Social links hover animation
    socialLinks.forEach((link) => {
      const handleSocialEnter = () => {
        gsap.to(link, {
          color: "#a26833", // mid-brown color
          scale: 1.1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleSocialLeave = () => {
        gsap.to(link, {
          color: "#523122", // dark-brown color
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      link.addEventListener("mouseenter", handleSocialEnter);
      link.addEventListener("mouseleave", handleSocialLeave);

      cleanupFunctions.push(() => {
        link.removeEventListener("mouseenter", handleSocialEnter);
        link.removeEventListener("mouseleave", handleSocialLeave);
      });
    });

    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup());
    };
  };
  // Hamburger menu toggle animation
  const toggleHamburgerAnimation = () => {
    const overlay = document.querySelector(".nav-overlay");

    const tl = gsap.timeline({
      defaults: {
        duration: 0.3,
        ease: "power2.inOut",
      },
    });

    if (!isMenuOpen) {
      // Open animation
      setIsMenuOpen(true);

      // Set initial clipPath and make visible
      gsap.set(overlay, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        visibility: "visible",
        opacity: 1,
      });

      // Set initial state for text elements
      gsap.set(".nav-links a, .social-links-wrapper a", {
        opacity: 0,
        y: 30,
      });

      tl.to(".line", {
        width: "24px",
        duration: 0.2,
      })
        .to(
          ".line-2",
          {
            width: "24px",
            marginTop: "0",
            duration: 0.2,
          },
          "<"
        )
        .to(".nav-btn", {
          duration: 0.3,
          backgroundColor: "#fff",
          gap: 0,
        })
        .to(
          overlay,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.8,
            ease: "power3.inOut",
          },
          "-=0.2"
        )
        .to(
          ".nav-links a",
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .to(
          ".social-links-wrapper a",
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .to(
          ".line",
          {
            rotate: "45deg",
            duration: 0.3,
          },
          "-=0.5"
        )
        .to(
          ".line-2",
          {
            rotate: "-45deg",
            duration: 0.3,
          },
          "<"
        );
    } else {
      // Close animation (reverse) - Faster and smoother
      setIsMenuOpen(false);

      tl.to(".nav-links a", {
        opacity: 0,
        y: -15,
        duration: 0.15,
        stagger: 0.02,
        ease: "power3.in",
      })
        .to(
          ".social-links-wrapper a",
          {
            opacity: 0,
            y: -10,
            duration: 0.1,
            stagger: 0.01,
            ease: "power3.in",
          },
          "<"
        )
        .to(
          ".line",
          {
            rotate: "0deg",
            duration: 0.2,
            ease: "power2.inOut",
          },
          "-=0.05"
        )
        .to(
          ".line-2",
          {
            rotate: "0deg",
            marginTop: "1rem",
            duration: 0.2,
            ease: "power2.inOut",
          },
          "<"
        )
        .to(".nav-btn", {
          duration: 0.2,
          backgroundColor: "transparent",
          gap: "0.5rem",
          ease: "power2.out",
        })
        .to(
          overlay,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 0.4,
            ease: "power2.inOut",
          },
          "-=0.05"
        )
        .to(".line", {
          width: "52px",
          duration: 0.15,
          ease: "power2.out",
        })
        .to(
          ".line-2",
          {
            width: "52px",
            duration: 0.15,
            ease: "power2.out",
          },
          "<"
        )
        .set(overlay, {
          visibility: "hidden",
          opacity: 0,
        });
    }
  };

  useGSAP(
    () => {
      const logo = magnetic.current;
      const navBtn = document.querySelector(".nav-btn");
      const storeBtn = document.querySelector(".store-btn");

      const cleanupFunctions = [];

      // Apply magnetic effect to logo
      if (logo) {
        const logoCleanup = createMagneticEffect(logo, 0.4);
        cleanupFunctions.push(logoCleanup);
      }

      // Apply magnetic effect to nav button (hamburger menu)
      if (navBtn) {
        const navBtnCleanup = createMagneticEffect(navBtn, 0.3);
        cleanupFunctions.push(navBtnCleanup);
      }

      // Apply magnetic effect to store button
      if (storeBtn) {
        const storeBtnCleanup = createMagneticEffect(storeBtn, 0.2);
        cleanupFunctions.push(storeBtnCleanup);
      }

      return () => {
        cleanupFunctions.forEach((cleanup) => cleanup());
      };
    },
    { scope: navContainer }
  );

  // Separate useGSAP for navigation links hover animation
  useGSAP(
    () => {
      if (!isMenuOpen) return;

      // Use the createNavLinksHoverEffect function
      const cleanupNavHover = createNavLinksHoverEffect();

      return cleanupNavHover;
    },
    { dependencies: [isMenuOpen] }
  );

  // Function to handle logo click
  const handleLogoClick = (e) => {
    e.preventDefault();
    if (onLogoClick) {
      onLogoClick();
    }
  };

  // Function to handle link clicks and close menu
  const handleLinkClick = () => {
    if (isMenuOpen) {
      toggleHamburgerAnimation();
    }
  };

  return (
    <>
      <nav className="nav-container">
        <SLink to="Hero" smooth={true} onClick={handleLogoClick}>
          <Link to="/" className="flex items-center">
            <img
              ref={magnetic}
              src="/images/nav-logo.svg"
              alt="nav-logo"
              className="nav-logo"
            />
          </Link>
        </SLink>
        {!isMobile && (
          <button className="nav-btn" onClick={toggleHamburgerAnimation}>
            <div className="line absolute" />
            <div className="line-2 absolute mt-4" />
          </button>
        )}
        <button className="store-btn">Find a Store</button>
      </nav>

      {/* Navigation Overlay Menu */}
      <div
        className="nav-overlay"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
        }}
      >
        <div className="w-full h-full flex">
          {/* Left side - Navigation Links */}
          <div ref={navContainer} className="nav-links-container">
            {navData.map((item, index) => (
              <div key={item.id} className="nav-links">
                <SLink to={item.label} smooth={true} onClick={handleLinkClick}>
                  <Link
                    to={item.link}
                    onClick={handleLinkClick}
                    className="nav-link"
                    data-nav-index={index}
                  >
                    <a>{item.label}</a>
                  </Link>
                </SLink>
              </div>
            ))}

            {/* Social Links */}
            <div className="social-links">
              <div className="social-links-wrapper">
                <a href="#" onClick={handleLinkClick}>
                  YouTube
                </a>
                <a href="#" onClick={handleLinkClick}>
                  Instagram
                </a>
                <a href="#" onClick={handleLinkClick}>
                  TikTok
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Product Image */}
          <div className="nav-image-container">
            <img src="/images/nav-home.webp" alt="Spylt Products" />
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
