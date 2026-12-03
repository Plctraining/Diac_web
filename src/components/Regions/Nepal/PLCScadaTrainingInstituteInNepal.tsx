"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaCheckCircle } from "react-icons/fa";
const PLCScadaTrainingInstituteInNepal = () => {
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };
  return (
    <div className="min-h-screen bg-gray-50">
    <div className="mx-auto w-full md:max-w-[80%]">
      <header className="bg-red-800 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="lg:text-3xl text-xl font-bold text-center">
            Best PLC SCADA Training in Nepal
          </h1>
          <p className="mt-2 text-center">
            Automation Training in Nepal, Live Project PLC SCADA Training in
            Nepal
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            About Course & Training
          </h2>
          <p className="text-gray-700">
            PLC SCADA training is designed to teach you about Programmable
            Logic Controllers (PLC) and SCADA systems. Whether you are a
            beginner or professional our courses will help you to enhance your
            skills in automation. We provide industry expert training with
            live project, so you can get practical knowledge which you can use
            in your career. so that our students get practical knowledge which
            can be implemented in the field.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            PLC SCADA Training Overview
          </h2>
          <p className="text-gray-700">
            Our industry training is designed to bridge the gap between
            academic learning and industry requirements. We offer specialized
            training on latest technologies in PLC and SCADA. This training is
            for companies who want to upskill their employees and individuals
            who want to stay ahead in their career. Our curriculum covers
            advanced topics and industry standards so our trainees are
            valuable to any organization.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            PLC SCADA Course Cover
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Introduction to PLC and SCADA systems</li>
            <li>PLC programming and configuration</li>
            <li>SCADA design and implementation</li>
            <li>Industrial communication protocols</li>
            <li>Real-time data acquisition and monitoring</li>
            <li>Troubleshooting and maintenance of PLC and SCADA systems</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Benefits of Training and Course
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Skill Up: Get hands on experience with latest PLC and SCADA technologies and be proficient in handling real world automation challenges.",
              "Career Boost: Our training programs are recognized by leading industries, increase your employability and career prospects.",
              "Expert Guidance: Learn from industry experts with years of experience, so you get the best training possible.",
              "Practical Learning: Our courses are practical oriented, so you can apply theoretical knowledge in real world scenarios.",
              "Certification: Get industry recognized certifications that validates your skills and knowledge in PLC and SCADA systems.",
            ].map((benefit, index) => (
              <div key={index} className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-brown mr-2 mt-1 flex-shrink-0" />
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            PLC SCADA Training Scope
          </h2>
          <p className="text-gray-700 mb-4">
            The scope of PLC SCADA training is huge and exciting. With
            automation spreading across various industries, there is a growing
            need for professionals who can design, implement and maintain PLC
            and SCADA systems. Here are the key industries that benefit from
            this training:
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-4">
            <li>Manufacturing</li>
            <li>Oil and Gas</li>
            <li>Pharmaceuticals</li>
            <li>Water and Wastewater Management</li>
            <li>Energy and Utilities</li>
            <li>Food and Beverage</li>
          </ul>
          <p className="text-gray-700">
            By doing our training you open doors to many career opportunities
            including Automation Engineer, PLC Programmer, SCADA System
            Analyst and more. Our alumni have got placed in top companies and
            contributing to their success and to the growth of the automation
            industry.
          </p>
        </section>

        <section className="mb-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Join DIAC Today</h2>
          <p className="text-gray-700 mb-4">
            Take the first step towards a rewarding career in the exciting
            field of industrial automation and robotics.
          </p>
          <Link href={"/contact-us"} className="bg-brown text-white px-6 py-2 rounded-md  transition duration-300">
            Enroll Now
          </Link>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Course Content</h2>
          <div className="space-y-4">
            <div className="border rounded-md">
              <button
                className="w-full text-left px-4 py-2 font-semibold flex justify-between items-center"
                onClick={() => toggleAccordion("plc")}
              >
                Programmable Logic Control (PLC) & Relay Logic Control (RLC)
                {activeAccordion === "plc" ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {activeAccordion === "plc" && (
                <div className="px-4 py-2">
                  <ol className="list-decimal list-inside text-gray-700">
                    <li>Introduction to PLC & RLC</li>
                    <li>World of Industrial automation</li>
                    <li>
                      Basics of electrical & Electronics Principles & concepts
                    </li>
                    <li>Logic Gates and Number Systems</li>
                    <li>PLC fundamentals, Type & Architecture</li>
                    <li>Selection of PLC Hardware (Inputs / Outputs)</li>
                    <li>Wiring of PLC – Source and Sink Concepts</li>
                    <li>Wiring of different field devices to PLC</li>
                    <li>Addressing and Scheduling of inputs & Outputs</li>
                    <li>Introduction to PLC Programming Software</li>
                    <li>Programming using Ladder logic</li>
                    <li>
                      Downloading and uploading of the application software to
                      PLC
                    </li>
                    <li>Basic / Advance Instruction</li>
                    <li>Faultfinding / Troubleshooting & Rectification</li>
                    <li>
                      Hands on Experience on Real time Industrial applications
                    </li>
                  </ol>
                </div>
              )}
            </div>
            <div className="border rounded-md">
              <button
                className="w-full text-left px-4 py-2 font-semibold flex justify-between items-center"
                onClick={() => toggleAccordion("scada")}
              >
                Supervisory Control and Data Acquisition (SCADA)
                {activeAccordion === "scada" ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </button>
              {activeAccordion === "scada" && (
                <div className="px-4 py-2">
                  <ol className="list-decimal list-inside text-gray-700">
                    <li>Introduction to SCADA software</li>
                    <li>Creating New SCADA Project</li>
                    <li>Introduction to Graphics and animation</li>
                    <li>Development & Creation of Tag & Mimic Window</li>
                    <li>Creating database of Tags</li>
                    <li>Basic of system and Application</li>
                    <li>
                      Attaching controls to graphic objects sizing, Blinking,
                      Filling
                    </li>
                    <li>Analog Entry, Movement of objects, Visibility</li>
                    <li>Engineering and Fundamentals of Projects</li>
                    <li>Real time and Historical Trending</li>
                    <li>Creating Alarms and Events</li>
                    <li>Application of scripts</li>
                    <li>Communication with Microsoft application and PLC</li>
                    <li>Net DDE Communication</li>
                    <li>Fault finding/Troubleshooting</li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Placement</h2>
          <ol className="list-decimal list-inside text-gray-700">
            <li>Enroll Course and Training</li>
            <li>Learn PLC & SCADA with HMI</li>
            <li>Interview Preparation</li>
            <li>Best Company Placement</li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Are There Offers for PLC and SCADA Courses in Nepal?",
                a: "Yes, DIAC has various offers and packages for PLC and SCADA training in Nepal. mail us at training@diac.co.in or call us at +91-99534 89987, +91-98187 80412, +91-97112 87737",
              },
              {
                q: "Which Institute Is Good for PLC and SCADA In Nepal?",
                a: "DIAC, Best institute for PLC and SCADA in Nepal, providing practical training and live projects with experienced trainers.",
              },
              {
                q: "What is the Duration & Fees of PLC and SCADA Course?",
                a: "Duration & Fees of PLC and SCADA course at DIAC varies as per the program and level of training. For more details mail us at training@diac.co.in or call us at +91-99534 89987, +91-98187 80412, +91-97112 87737",
              },
              {
                q: "What Is the Scope of PLC And SCADA?",
                a: "PLC and SCADA is used in industrial automation, has huge career opportunities in various sectors like manufacturing, power, oil and gas and more. Professionals with these skills are in demand.",
              },
              {
                q: "How to Become A PLC and SCADA Professional?",
                a: "To become a PLC and SCADA professional, join our comprehensive training program which includes theory, practical and industry exposure. Continuous learning and practice is the key to master these technologies.",
              },
              {
                q: "Who should join The PLC and SCADA Training?",
                a: "PLC and SCADA training is for engineering students, working professionals and technicians who want to upgrade their skills and move ahead in industrial automation.",
              },
              {
                q: "What are the Prerequisites for The PLC and SCADA Course?",
                a: "No prior knowledge of electronics and electrical is required. But DIAC courses are designed for beginners too.",
              },
              {
                q: "What are the Payment Options?",
                a: "DIAC has flexible payment options, online payment, bank transfer and installment plans. mail us at training@diac.co.in or call us at +91-99534 89987, +91-98187 80412, +91-97112 87737",
              },
              {
                q: "Why DIAC is the best for PLC SCADA training?",
                a: "DIAC is the best for PLC SCADA training due to its industry-expert trainers, comprehensive curriculum, hands-on training, state-of-the-art facilities, excellent placement support, flexible learning options, and frequent promotional offers.",
              },
            ].map((faq, index) => (
              <div key={index} className="border rounded-md">
                <button
                  className="w-full text-left px-4 py-2 font-semibold flex justify-between items-center"
                  onClick={() => toggleAccordion(`faq-${index}`)}
                >
                  {faq.q}
                  {activeAccordion === `faq-${index}` ? (
                    <FaChevronUp />
                  ) : (
                    <FaChevronDown />
                  )}
                </button>
                {activeAccordion === `faq-${index}` && (
                  <div className="px-4 py-2 text-gray-700">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
  )
}

export default PLCScadaTrainingInstituteInNepal
