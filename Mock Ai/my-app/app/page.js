import Create from "@/components/Create";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full relative"         style={{
      backgroundImage: `
        linear-gradient(45deg, transparent 49%, #e5e7eb 49%, #e5e7eb 51%, transparent 51%),
        linear-gradient(-45deg, transparent 49%, #e5e7eb 49%, #e5e7eb 51%, transparent 51%)
      `,
      backgroundSize: "40px 40px",
    }}>
   
 
   <h1 className='text-bold text-6xl text-white text-center pt-10'>
            CREATE MOCKUPS SEAMLESSLY
        </h1>
        <h2 className='text-bold text-2xl text-center'>
            Just Upload A design And Get High-Definition Mockups
        </h2>
  </div>
  );
}
