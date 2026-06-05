import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Example() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900&display=swap');
    
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section className="w-full flex flex-col items-center justify-start py-12">
        <div className="max-w-3xl text-center px-4">
          <h1 className="text-3xl font-semibold text-white">Our Gallery</h1>
          <p className="text-sm text-slate-400 mt-2">
            A visual glimpse inside Dr. Rekha's Speciality Dental Clinic – comforting spaces, professional equipment, and happy smiles.
          </p>
        </div>

        {/* Gallery Accordion */}
        <div className="flex items-center gap-2 h-[400px] w-full max-w-5xl mt-10 px-4">
          {[
            "gallery/619795292_18065287025541674_4598533854753837281_n.webp",
            "gallery/622391874_18101526697863222_4513626336242358843_n.jpg",
            "gallery/623355912_18079436216022737_6900847368643835698_n.webp",
            "gallery/unnamed (51).jpg",
          ].map((src, idx) => (
            <div
              key={idx}
              className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full"
            >
              <img
                className="h-full w-full object-cover object-center"
                src={src}
                alt={`gallery-image-${idx}`}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
