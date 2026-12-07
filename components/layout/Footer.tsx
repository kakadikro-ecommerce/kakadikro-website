"use client";

import { Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";

const fbLink = process.env.NEXT_PUBLIC_FACEBOOK_URL;
const instaLink = process.env.NEXT_PUBLIC_INSTAGRAM_URL;
const ytLink = process.env.NEXT_PUBLIC_YOUTUBE_URL;

const Footer = () => {
  const brandBlock = (
    <div className="flex w-full flex-col items-center gap-3 text-center md:items-start md:text-left xl:max-w-sm">
      <Link href="/" className="flex shrink-0 cursor-pointer items-center">
        <div className="flex h-12 items-center md:h-14">
          <img
            src="/assets/logo.png"
            alt="Kaka Dikro"
            className="h-12 w-auto object-contain md:h-14"
          />
        </div>
      </Link>
      <p className="max-w-[260px] text-sm font-bold leading-relaxed text-[#003d4d] md:text-[14px]">
        Parvat patiya, Surat -395010 Gujarat, India.
      </p>
      <div className="flex flex-col gap-1 text-sm text-[#003d4d]">
        <p>
          <span className="font-semibold">Email -</span>{" "}
          <a
            href="mailto:kakadikroproduct@gmail.com"
            className="underline underline-offset-2"
          >
            kakadikroproduct@gmail.com
          </a>
        </p>
      </div>
      <div className="mt-1 flex justify-center gap-3 md:justify-start">
        <a
          href={fbLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="rounded-full bg-[#1f7a34] p-2.5 text-white transition hover:bg-[#17652b]"
        >
          <Facebook size={16} />
        </a>
        <a
          href={instaLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="rounded-full bg-[#1f7a34] p-2.5 text-white transition hover:bg-[#17652b]"
        >
          <Instagram size={16} />
        </a>
        <a
          href={ytLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="rounded-full bg-[#1f7a34] p-2.5 text-white transition hover:bg-[#17652b]"
        >
          <Youtube size={16} />
        </a>
      </div>
    </div>
  );

  const infoBlock = (
    <div className="w-full text-center md:max-w-[220px] md:text-left">
      <h3 className="mb-2 text-base font-semibold text-[#003d4d] sm:mb-3">
        Info
      </h3>
      <ul className="flex flex-col gap-2 text-sm font-bold text-[#003d4d]">
        <li>
          <Link href="/products" className="inline-block transition hover:translate-x-1">
            All Products
          </Link>
        </li>
        <li>
          <Link href="/about" className="inline-block transition hover:translate-x-1">
            About Us
          </Link>
        </li>
        <li>
          <Link href="/contactUs" className="inline-block transition hover:translate-x-1">
            Contact Us
          </Link>
        </li>
        <li>
          <Link href="/trackOrder" className="inline-block transition hover:translate-x-1">
            Track Your Order
          </Link>
        </li>
      </ul>
    </div>
  );

  const linksBlock = (
    <div className="w-full text-center md:max-w-[220px] md:text-left">
      <h3 className="mb-2 text-base font-semibold text-[#003d4d] sm:mb-3">
        Quick Links
      </h3>
      <ul className="flex flex-col gap-2 text-sm font-bold text-[#003d4d]">
        <li>
          <a href="#">Search</a>
        </li>
        <li>
          <a href="#">Privacy Policy</a>
        </li>
        <li>
          <a href="#">Terms of Service</a>
        </li>
        <li>
          <a href="#">Shipping Policy</a>
        </li>
        <li>
          <a href="#">Refund & Cancellations</a>
        </li>
      </ul>
    </div>
  );

  return (
    <footer className="bg-page-texture relative mt-16 w-full font-[family-name:var(--font-serif-stack)]">
      {/* Mobile / small tablet: readable cream panels, landscape strip below */}
      <div className="md:hidden">
        <div className="mx-auto w-full max-w-lg space-y-4 px-4 py-8">
          <div className="w-full px-5 py-5">
            {brandBlock}
          </div>
          <div className="grid w-full grid-cols-1 gap-4 min-[420px]:grid-cols-2">
            <div className="w-full px-5 py-5">
              {infoBlock}
            </div>
            <div className="w-full px-5 py-5">
              {linksBlock}
            </div>
          </div>
          <p className="py-2.5 text-center text-xs font-medium text-[#003d4d]">
            &copy; {new Date().getFullYear()} Kaka Dikro. All Rights Reserved.
          </p>
        </div>
        <img
          src="/assets/footer.PNG"
          alt=""
          aria-hidden="true"
          className="pointer-events-none block h-[220px] w-full object-cover object-[center_80%] sm:h-[260px]"
        />
      </div>

      {/* Desktop: full artwork at natural aspect — no crop */}
      <div className="relative hidden w-full md:block">
        <img
          src="/assets/footer.PNG"
          alt=""
          aria-hidden="true"
          className="pointer-events-none block h-auto w-full select-none"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#FDECD8]/45 to-transparent" />
        <div className="absolute inset-0 z-10">
          <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-between gap-4 px-6 py-6 xl:px-8">
            <div className="flex items-start justify-between gap-8 text-left lg:gap-10">
              {brandBlock}
              {infoBlock}
              {linksBlock}
            </div>
            <div className="border-t border-[#003d4d]/15 pt-2 text-center text-xs text-[#003d4d]/85">
              &copy; {new Date().getFullYear()} Kaka Dikro. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
