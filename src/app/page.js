"use client";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const images = [
  "/images/001.jpg",
  "/images/002.jpg",
  "/images/003.jpg",
  "/images/004.jpg",
  "/images/006.jpg",
  "/images/007.jpg",
  "/images/008.jpg",
  "/images/009.jpg",
  "/images/010.jpg",
  "/images/011.jpg",
  "/images/012.jpg",
  "/images/013.jpg",
  "/images/014.jpg",
  "/images/015.jpg",
  "/images/016.jpg",
  "/images/017.jpg"
];

export default function HomePage() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
  };

  return (
    <div className="page-wrapper">
      <main className="main-wrapper main-content">
        {/* اسلایدر وسط‌چین با عرض محدود */}
        <div className="slider-container">
          <Slider {...settings}>
            {images.map((src, index) => (
              <div key={index} className="slide">
                <Image
                  src={src}
                  alt={`slide ${index + 1}`}
                  width={600}
                  height={400}
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* متن خوش‌آمدگویی و معرفی */}
        <h2 className="title">به سایت رسمی علیرضا طبرزدی خوش آمدید</h2>
        <div className="info-box">
          <p className="info-text">مدرس دوره‌های کوچینگ و توسعه فردی</p>
          <p className="info-text">کارشناسی روانشناسی بالینی (دانشگاه آزاد اسلامی واحد تهران شمال)</p>
          <p className="info-text">کارشناسی ارشد روانشناسی (دانشگاه آزاد اسلامی واحد تهران مرکزی)</p>
          <p className="info-text">دکتری روانشناسی (در حال اخذ از نظام روانشناسی - MTT)</p>
        </div>
      </main>
    </div>
  );
}