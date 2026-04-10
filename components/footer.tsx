import React from "react";
import Link from "next/link";
import { footerLinks } from "@/constants/footer";
import logo from "@/public/logo.svg";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className=" bg-[#F5F5F5]">
      <div className=" px-space-4 min-[1300px]:px-0 container mx-auto max-w-[1280px] pt-space-8">
        <Image src={logo} alt="dealdome logo" width={140} />
      </div>
      <div className="container max-w-[1280px] mx-auto  px-space-4 min-[1300px]:px-0 py-space-8 min-[500px]:flex max-[500px]:space-y-space-5 justify-between flex-wrap gap-gutter-default">
        {footerLinks.map((section) => (
          <div key={section.id}>
            <h2 className="text-h1 font-sf-pro text-secondary-30 mb-4  font-medium">
              {section.title}
            </h2>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-secondary-30 font-sf-pro font-normal hover:text-primary-50 transition-all text-body1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* Copyright */}
      <div className="py-space-4   px-space-4 min-[1300px]:px-0 border-t bg-white border-gray-200">
        <p className="text-center text-gray-600 text-sm">
          © dealdome.com 2025, All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
