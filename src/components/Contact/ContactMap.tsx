
"use client";

import {
  Mail,
  Phone,
  MapPin,
  Building,
} from "lucide-react";

export function ContactMapSection() {
  return (
    <>
      {/* FIRST SECTION - EXISTING NOIDA BRANCH */}
      <section className="bg-[#fbfcff] pt-16 md:pt-28 pb-16 md:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* NOIDA MAP */}
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
            <iframe
              width="100%"
              height="420"
              src="https://maps.google.com/maps?q=C-65,%202nd%20Floor,%20Near%20Sector-15%20Metro%20Station,%20Sector%202,%20Noida,%20Uttar%20Pradesh%20201301&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[280px] sm:h-[350px] md:h-[420px]"
              loading="lazy"
            />
          </div>

          {/* NOIDA CONTENT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight tracking-wide text-[#111827]">
              Industrial Automation Training for Real-World Careers
            </h2>

            <p className="text-gray-600 mb-8 text-[15px] sm:text-base leading-relaxed">
              We provide hands-on training in PLC, SCADA, HMI, Robotics,
              and Industrial Automation technologies to help students
              and professionals build industry-ready skills and successful careers.
            </p>

            {/* NOIDA CARD */}
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-red-100 shadow-lg">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3 text-[#111827]">
                <Building className="text-[#801717]" />
                DIAC Institute Training Center
              </h3>

              {/* ADDRESS */}
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-[#801717] shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  C-65, 2nd Floor, Metro Station, near Sector-15,
                  C Block, Sector 2, Noida,
                  Uttar Pradesh 201301, India
                </p>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4 mb-6">
                <Phone className="text-[#801717] shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-sm sm:text-base">
                  Training: +91 99534 89987
                </p>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <Mail className="text-[#801717] shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-sm sm:text-base break-all">
                  training@diac.co.in
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION - FARIDABAD BRANCH */}
      <section className="bg-[#fbfcff] pt-16 md:pt-28 pb-16 md:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* FARIDABAD MAP */}
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.6463874576903!2d77.3397629!3d28.429925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdd1a641fae2b%3A0xaad590635ec167a4!2sDynamic%20Institute%20of%20Automation%20%26%20Controls!5e0!3m2!1sen!2sin!4v1796381929104!5m2!1sen!2sin"
              width="100%"
              height="420"
              className="w-full h-[280px] sm:h-[350px] md:h-[420px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          {/* FARIDABAD CONTENT */}
          <div>
            {/* FARIDABAD CARD */}
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-red-100 shadow-lg">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3 text-[#111827]">
                <Building className="text-[#801717]" />
                DIAC Institute Training Center Faridabad
              </h3>

              {/* ADDRESS */}
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-[#801717] shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Main, Master Road, near Bohra Farm, Jeevan Nagar,
                  Sector 87, Mukut Garden, Faridabad,
                  Haryana 121014, India
                </p>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4 mb-6">
                <Phone className="text-[#801717] shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-sm sm:text-base">
                  Training: +91 99534 89997
                </p>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <Mail className="text-[#801717] shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-sm sm:text-base break-all">
                  training@diac.co.in
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
